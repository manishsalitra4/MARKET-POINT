import React, { useState } from "react";

const groupsList = [
    { id: 1, name: "Marketing Team", members: ["alice@example.com", "bob@example.com"] },
    { id: 2, name: "Developers", members: ["carol@example.com", "dave@example.com"] },
    { id: 3, name: "Designers", members: ["eve@example.com", "frank@example.com"] },
];

export default function InviteParticipants({ onInvite }) {
    const [selectedGroups, setSelectedGroups] = useState([]);
    const [customEmails, setCustomEmails] = useState("");
    const [invited, setInvited] = useState([]);

    const handleGroupChange = (groupId) => {
        setSelectedGroups((prev) =>
            prev.includes(groupId)
                ? prev.filter((id) => id !== groupId)
                : [...prev, groupId]
        );
    };

    const handleInvite = () => {
        // Collect emails from selected groups
        const groupEmails = groupsList
            .filter((group) => selectedGroups.includes(group.id))
            .flatMap((group) => group.members);

        // Collect custom emails (comma or semicolon separated)
        const customList = customEmails
            .split(/[,;]+/)
            .map((email) => email.trim())
            .filter((email) => email);

        // Combine and deduplicate
        const allInvites = Array.from(new Set([...groupEmails, ...customList]));

        setInvited(allInvites);
        if (onInvite) onInvite(allInvites);
    };

    return (
        <div>
            <h2>Invite Participants</h2>
            <div>
                <h4>Select Groups:</h4>
                {groupsList.map((group) => (
                    <label key={group.id} style={{ display: "block", marginBottom: 4 }}>
                        <input
                            type="checkbox"
                            checked={selectedGroups.includes(group.id)}
                            onChange={() => handleGroupChange(group.id)}
                        />
                        {group.name}
                    </label>
                ))}
            </div>
            <div style={{ marginTop: 16 }}>
                <h4>Or Add Custom Emails:</h4>
                <textarea
                    rows={3}
                    placeholder="Enter emails separated by comma or semicolon"
                    value={customEmails}
                    onChange={(e) => setCustomEmails(e.target.value)}
                    style={{ width: "100%" }}
                />
            </div>
            <button style={{ marginTop: 16 }} onClick={handleInvite}>
                Add Invite
            </button>
            {invited.length > 0 && (
                <div style={{ marginTop: 16 }}>
                    <h4>Invited Participants:</h4>
                    <ul>
                        {invited.map((email) => (
                            <li key={email}>{email}</li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
}