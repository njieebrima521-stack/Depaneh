import { useEffect, useMemo, useRef, useState } from "react";
import {
  Car,
  Heart,
  MessageCircle,
  Package,
  Pin,
  Plus,
  Reply,
  Search,
  Send,
  Tag,
  Trash2,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { useDemo } from "./store";
import {
  communityChannels,
  initialCommunityMessages,
  type CommunityChannel,
  type CommunityMessage,
} from "./data";
import { activeDealer, activeUserId } from "./operations";

const channelMeta: Record<CommunityChannel, { code: string; tone: string }> = {
  general: { code: "GW", tone: "tone-blue" },
  diagnostics: { code: "DR", tone: "tone-amber" },
  "parts-sourcing": { code: "PS", tone: "tone-teal" },
  "euro-vehicles": { code: "EG", tone: "tone-violet" },
};

const memberTones = [
  "tone-blue",
  "tone-coral",
  "tone-teal",
  "tone-lime",
  "tone-pink",
  "tone-violet",
];

function initials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function formatTime(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function formatCompactTime(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  const diffMin = Math.max(0, Math.round((Date.now() - date.getTime()) / 60_000));
  if (diffMin < 1) return "Now";
  if (diffMin < 60) return `${diffMin}m`;
  const diffHr = Math.round(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h`;
  const startOf = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const diffDays = Math.round((startOf(new Date()) - startOf(date)) / 86_400_000);
  if (diffDays === 1) return "Yesterday";
  return date.toLocaleDateString([], { weekday: "short" });
}

function formatDayLabel(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "Recent";
  const now = new Date();
  const startOf = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const diffDays = Math.round((startOf(now) - startOf(date)) / 86_400_000);
  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "Yesterday";
  return date.toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" });
}

export function CommunityPage({ role }: { role: string }) {
  const { state, setState } = useDemo();
  const [channel, setChannel] = useState<CommunityChannel>("general");
  const [draft, setDraft] = useState("");
  const [replyTo, setReplyTo] = useState<CommunityMessage | null>(null);
  const [showTags, setShowTags] = useState(false);
  const [vehicleTag, setVehicleTag] = useState("");
  const [partTag, setPartTag] = useState("");
  const [sidebarQuery, setSidebarQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const streamRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  const messages = useMemo(
    () => state.communityMessages ?? initialCommunityMessages,
    [state.communityMessages],
  );

  const currentUserId = activeUserId(state);
  const currentUser = state.users.find((u) => u.id === currentUserId);
  const isDealer = role === "dealer";
  const currentDealer = isDealer ? activeDealer(state) : undefined;
  const senderRole: "Mechanic" | "Dealer" = isDealer ? "Dealer" : "Mechanic";
  const senderName =
    currentUser?.name ?? (isDealer ? (currentDealer?.name ?? "Dealer") : "Mechanic");
  const senderBusiness = isDealer ? currentDealer?.name : undefined;

  const activeChannel = communityChannels.find((c) => c.id === channel) ?? communityChannels[0]!;
  const activeMeta = channelMeta[activeChannel.id];

  const members = useMemo(() => {
    const seen = new Set<string>();
    const list: {
      id: string;
      name: string;
      role: string;
      business?: string | undefined;
      tone: string;
    }[] = [];
    let i = 0;
    for (const u of state.users) {
      if (u.role !== "Mechanic" && u.role !== "Dealer") continue;
      if (u.status === "Suspended") continue;
      const id = u.id ?? u.name;
      if (seen.has(id)) continue;
      seen.add(id);
      const dealer = u.dealerId ? state.dealers.find((d) => d.id === u.dealerId) : undefined;
      list.push({
        id,
        name: u.name,
        role: u.role,
        tone: memberTones[i % memberTones.length]!,
        ...(dealer ? { business: dealer.name } : {}),
      });
      i += 1;
    }
    return list;
  }, [state.users, state.dealers]);

  const normalizedSidebar = sidebarQuery.trim().toLowerCase();

  const filteredChannels = useMemo(
    () =>
      communityChannels.filter((c) => {
        if (!normalizedSidebar) return true;
        return (
          c.name.toLowerCase().includes(normalizedSidebar) ||
          c.subtitle.toLowerCase().includes(normalizedSidebar)
        );
      }),
    [normalizedSidebar],
  );

  const filteredMembers = useMemo(
    () =>
      members.filter((m) => {
        if (!normalizedSidebar) return true;
        return (
          m.name.toLowerCase().includes(normalizedSidebar) ||
          m.role.toLowerCase().includes(normalizedSidebar) ||
          (m.business?.toLowerCase().includes(normalizedSidebar) ?? false)
        );
      }),
    [members, normalizedSidebar],
  );

  const channelMessages = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return messages
      .filter((m) => m.channel === channel)
      .filter((m) => {
        if (!normalized) return true;
        return [m.text, m.authorName, m.authorBusiness, m.vehicleTag, m.partTag]
          .filter(Boolean)
          .some((field) => String(field).toLowerCase().includes(normalized));
      })
      .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
  }, [messages, channel, query]);

  const pinnedMessage = useMemo(
    () => messages.find((m) => m.channel === channel && m.pinned) ?? null,
    [messages, channel],
  );

  const messageById = useMemo(() => {
    const map = new Map<string, CommunityMessage>();
    for (const m of messages) map.set(m.id, m);
    return map;
  }, [messages]);

  const groupedByDay = useMemo(() => {
    const groups: { label: string; items: CommunityMessage[] }[] = [];
    for (const item of channelMessages) {
      const label = formatDayLabel(item.createdAt);
      const last = groups[groups.length - 1];
      if (!last || last.label !== label) {
        groups.push({ label, items: [item] });
      } else {
        last.items.push(item);
      }
    }
    return groups;
  }, [channelMessages]);

  const prevCountRef = useRef(channelMessages.length);
  useEffect(() => {
    const el = streamRef.current;
    if (!el) return;
    if (channelMessages.length >= prevCountRef.current) {
      el.scrollTop = el.scrollHeight;
    }
    prevCountRef.current = channelMessages.length;
  }, [channel, channelMessages.length]);

  function sendMessage() {
    const text = draft.trim();
    if (!text) return;
    const cleanVehicle = vehicleTag.trim();
    const cleanPart = partTag.trim();
    const nextMessage: CommunityMessage = {
      id: `cm-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      channel,
      authorId: currentUserId,
      authorName: senderName,
      authorRole: senderRole,
      ...(senderBusiness ? { authorBusiness: senderBusiness } : {}),
      text,
      createdAt: new Date().toISOString(),
      ...(replyTo ? { replyToId: replyTo.id } : {}),
      ...(cleanVehicle ? { vehicleTag: cleanVehicle } : {}),
      ...(cleanPart ? { partTag: cleanPart } : {}),
      likes: [],
    };
    setState((s) => ({
      ...s,
      communityMessages: [...(s.communityMessages ?? initialCommunityMessages), nextMessage],
    }));
    setDraft("");
    setReplyTo(null);
    setVehicleTag("");
    setPartTag("");
    setShowTags(false);
    inputRef.current?.focus();
  }

  function toggleLike(id: string) {
    setState((s) => ({
      ...s,
      communityMessages: (s.communityMessages ?? initialCommunityMessages).map((m) => {
        if (m.id !== id) return m;
        const already = m.likes.includes(currentUserId);
        return {
          ...m,
          likes: already
            ? m.likes.filter((uid) => uid !== currentUserId)
            : [...m.likes, currentUserId],
        };
      }),
    }));
  }

  function deleteMessage(id: string) {
    setState((s) => ({
      ...s,
      communityMessages: (s.communityMessages ?? initialCommunityMessages).filter(
        (m) => m.id !== id,
      ),
    }));
    if (replyTo?.id === id) setReplyTo(null);
    toast.success("Message removed.");
  }

  function jumpToMessage(id: string) {
    const target = streamRef.current?.querySelector(`[data-message-id="${id}"]`);
    if (target instanceof HTMLElement) {
      target.scrollIntoView({ behavior: "smooth", block: "center" });
      setHighlightedId(id);
      window.setTimeout(() => setHighlightedId((curr) => (curr === id ? null : curr)), 1400);
    }
  }

  function startNewPost() {
    setShowTags(true);
    setReplyTo(null);
    window.requestAnimationFrame(() => inputRef.current?.focus());
  }

  return (
    <section className="community-page">
      <div className="community-shell">
        <aside className="community-sidebar" aria-label="Community groups">
          <div className="community-sidebar-head">
            <h1>Messages</h1>
            <button
              type="button"
              className="community-new-btn"
              onClick={startNewPost}
              aria-label="Start a new message"
              title="New message with optional vehicle/part tag"
            >
              <Plus size={18} strokeWidth={2.2} />
            </button>
          </div>

          <div className="community-sidebar-search">
            <Search size={15} />
            <input
              type="search"
              value={sidebarQuery}
              onChange={(e) => setSidebarQuery(e.target.value)}
              placeholder="Search chats"
              aria-label="Search chats and members"
            />
          </div>

          <div className="community-channel-list" role="tablist" aria-label="Discussion groups">
            {filteredChannels.map((c) => {
              const meta = channelMeta[c.id];
              const list = messages.filter((m) => m.channel === c.id);
              const latest = list[list.length - 1];
              const isActive = c.id === channel;
              return (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`community-channel-btn ${isActive ? "is-active" : ""}`}
                  onClick={() => {
                    setChannel(c.id);
                    setReplyTo(null);
                    setQuery("");
                  }}
                >
                  <span className={`community-circle ${meta.tone}`} aria-hidden="true">
                    {meta.code}
                  </span>
                  <span className="community-channel-meta">
                    <span className="community-channel-top">
                      <strong>{c.name}</strong>
                      {latest && (
                        <span className="community-channel-time">
                          {formatCompactTime(latest.createdAt)}
                        </span>
                      )}
                    </span>
                    <span className="community-channel-bottom">
                      <span className="community-channel-preview">
                        {latest ? `${latest.authorName.split(" ")[0]}: ${latest.text}` : c.subtitle}
                      </span>
                      {list.length > 0 && (
                        <span
                          className="community-count-badge"
                          aria-label={`${list.length} messages`}
                        >
                          {list.length}
                        </span>
                      )}
                    </span>
                  </span>
                </button>
              );
            })}

            {filteredMembers.length > 0 && (
              <div className="community-members-block" aria-label="Mechanics and dealers">
                <span className="community-members-label">Mechanics &amp; Dealers</span>
                {filteredMembers.map((member) => (
                  <button
                    key={member.id}
                    type="button"
                    className="community-channel-btn is-member"
                    onClick={() => {
                      setDraft((prev) =>
                        prev.includes(`@${member.name}`)
                          ? prev
                          : `${prev ? `${prev} ` : ""}@${member.name} `,
                      );
                      inputRef.current?.focus();
                    }}
                    title={`Mention ${member.name} in ${activeChannel.name}`}
                  >
                    <span className={`community-circle ${member.tone}`} aria-hidden="true">
                      {initials(member.name)}
                    </span>
                    <span className="community-channel-meta">
                      <span className="community-channel-top">
                        <strong>{member.name}</strong>
                      </span>
                      <span className="community-channel-preview">
                        {member.role}
                        {member.business ? ` · ${member.business}` : ""}
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </aside>

        <div className="community-chat">
          <header className="community-chat-head">
            <div className="community-chat-identity">
              <span className={`community-circle is-head ${activeMeta.tone}`} aria-hidden="true">
                {activeMeta.code}
              </span>
              <div className="community-chat-title">
                <h2>{activeChannel.name}</h2>
                <p>
                  {members.length} members · Posting as {senderName}
                  {senderBusiness ? ` (${senderBusiness})` : ""}
                </p>
              </div>
            </div>
            <button
              type="button"
              className={`community-icon-btn ${searchOpen ? "is-active" : ""}`}
              aria-label="Search messages in this group"
              onClick={() => {
                setSearchOpen((open) => !open);
                if (searchOpen) setQuery("");
              }}
            >
              {searchOpen ? <X size={18} /> : <Search size={18} />}
            </button>
          </header>

          {searchOpen && (
            <div className="community-search-bar">
              <Search size={15} />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`Search in ${activeChannel.name}...`}
                aria-label="Search messages"
              />
              {query && (
                <button type="button" onClick={() => setQuery("")} aria-label="Clear search">
                  <X size={14} />
                </button>
              )}
            </div>
          )}

          {pinnedMessage && !query && (
            <button
              type="button"
              className="community-pinned"
              onClick={() => jumpToMessage(pinnedMessage.id)}
            >
              <Pin size={13} />
              <span className="community-pinned-text">
                <strong>Pinned:</strong> {pinnedMessage.text}
              </span>
            </button>
          )}

          <div className="community-stream" ref={streamRef} aria-live="polite">
            {groupedByDay.length === 0 ? (
              <div className="community-empty">
                <MessageCircle size={26} />
                <p>
                  {query
                    ? `No messages matched “${query}”.`
                    : "No messages here yet. Start the conversation below."}
                </p>
              </div>
            ) : (
              groupedByDay.map((group) => (
                <div key={group.label} className="community-day-group">
                  <div className="community-day-divider">
                    <span>{group.label}</span>
                  </div>
                  {group.items.map((msg, idx) => {
                    const isMine = msg.authorId === currentUserId;
                    const prev = group.items[idx - 1];
                    const showAuthor = !isMine && (!prev || prev.authorId !== msg.authorId);
                    const quoted = msg.replyToId ? messageById.get(msg.replyToId) : undefined;
                    const liked = msg.likes.includes(currentUserId);
                    return (
                      <article
                        key={msg.id}
                        data-message-id={msg.id}
                        className={`community-msg-row ${isMine ? "is-mine" : "is-other"} ${showAuthor ? "is-first" : "is-grouped"} ${highlightedId === msg.id ? "is-highlighted" : ""}`}
                      >
                        <div className="community-bubble-wrap">
                          {showAuthor && (
                            <div className="community-author-line">
                              <strong>{msg.authorName}</strong>
                              <span>
                                {msg.authorRole}
                                {msg.authorBusiness ? ` · ${msg.authorBusiness}` : ""}
                              </span>
                            </div>
                          )}

                          <div className="community-bubble">
                            {quoted && (
                              <button
                                type="button"
                                className="community-quote"
                                onClick={() => jumpToMessage(quoted.id)}
                              >
                                <strong>{quoted.authorName}</strong>
                                <span>{quoted.text}</span>
                              </button>
                            )}

                            <p className="community-msg-text">{msg.text}</p>

                            {(msg.vehicleTag || msg.partTag) && (
                              <div className="community-tags">
                                {msg.vehicleTag && (
                                  <span className="community-tag">
                                    <Car size={11} /> {msg.vehicleTag}
                                  </span>
                                )}
                                {msg.partTag && (
                                  <span className="community-tag">
                                    <Package size={11} /> {msg.partTag}
                                  </span>
                                )}
                              </div>
                            )}
                          </div>

                          <div
                            className={`community-msg-meta ${msg.likes.length > 0 ? "has-likes" : ""}`}
                          >
                            <time dateTime={msg.createdAt}>{formatTime(msg.createdAt)}</time>
                            <button
                              type="button"
                              className={`community-action-btn ${liked ? "is-liked" : ""}`}
                              onClick={() => toggleLike(msg.id)}
                              aria-label={liked ? "Remove helpful mark" : "Mark message helpful"}
                            >
                              <Heart size={12} fill={liked ? "currentColor" : "none"} />
                              {msg.likes.length > 0 && <span>{msg.likes.length}</span>}
                            </button>
                            <button
                              type="button"
                              className="community-action-btn"
                              onClick={() => {
                                setReplyTo(msg);
                                inputRef.current?.focus();
                              }}
                              aria-label={`Reply to ${msg.authorName}`}
                            >
                              <Reply size={12} /> Reply
                            </button>
                            {isMine && (
                              <button
                                type="button"
                                className="community-action-btn is-delete"
                                onClick={() => deleteMessage(msg.id)}
                                aria-label="Delete message"
                              >
                                <Trash2 size={12} />
                              </button>
                            )}
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              ))
            )}
          </div>

          <form
            className="community-composer"
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
          >
            {replyTo && (
              <div className="community-reply-bar">
                <div>
                  <strong>Replying to {replyTo.authorName}</strong>
                  <span>{replyTo.text}</span>
                </div>
                <button type="button" onClick={() => setReplyTo(null)} aria-label="Cancel reply">
                  <X size={15} />
                </button>
              </div>
            )}

            {showTags && (
              <div className="community-tag-inputs">
                <label>
                  <span>Vehicle (optional)</span>
                  <input
                    type="text"
                    value={vehicleTag}
                    onChange={(e) => setVehicleTag(e.target.value)}
                    placeholder="e.g. Toyota Hilux 2020"
                  />
                </label>
                <label>
                  <span>Part / OEM (optional)</span>
                  <input
                    type="text"
                    value={partTag}
                    onChange={(e) => setPartTag(e.target.value)}
                    placeholder="e.g. 43512-0K060"
                  />
                </label>
              </div>
            )}

            <div className="community-input-row">
              <button
                type="button"
                className={`community-icon-btn ${showTags || vehicleTag || partTag ? "is-active" : ""}`}
                onClick={() => setShowTags((open) => !open)}
                aria-label="Tag a vehicle or part number"
                title="Tag a vehicle or part number"
              >
                <Tag size={17} />
              </button>
              <textarea
                ref={inputRef}
                rows={1}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage();
                  }
                }}
                placeholder={`Write a message in ${activeChannel.name}...`}
                aria-label="Write a community message"
              />
              <button
                type="submit"
                className="community-send-btn"
                disabled={!draft.trim()}
                aria-label="Send message"
              >
                <Send size={16} />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
