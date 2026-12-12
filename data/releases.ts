import { Release } from "@/types/release";

const defaultResources = [
  {
    label: "Share feedback",
    url: "mailto:info@kaizenhealth.io",
  },
  {
    label: "Support center",
    url: "/support",
  },
];

const linkBullet = (label: string, url: string) => ({ label, url });

const stayConnectedBullets = [
  linkBullet(
    "Instagram: @kaizenhealthio",
    "https://www.instagram.com/kaizenhealthio",
  ),
  linkBullet("X: @kaizenhealthio", "https://x.com/kaizenhealthio"),
  linkBullet("Email: info@kaizenhealth.io", "mailto:info@kaizenhealth.io"),
];

const stayConnectedSection = (body?: string) => ({
  heading: "Stay Connected",
  body:
    body ??
    "Stay in the loop with release news, tips, and roadmap previews from the Kaizen Health team.",
  bullets: stayConnectedBullets,
});

export const releases: Release[] = [
  {
    slug: "1-20-0-family-health-assistant",
    version: "1.20.0",
    title: "A family health assistant for the days between visits",
    summary:
      "Explore redesigned Groups and Health Profile, see how Kai follows up on symptoms, and choose which check-ins fit your day.",
    publishedAt: "2026-12-11",
    status: "general-availability",
    audience: "everyone",
    heroImage: "/images/updates/1-20-0-kai-check-in.png",
    heroImageAlt:
      "A sample check-in logs a mild cough. A few days later, Kai asks whether it cleared up or is still ongoing.",
    heroImageWidth: 1200,
    heroImageHeight: 1480,
    tags: ["Family sharing", "Health Score", "Kai", "Notifications"],
    highlights: [
      {
        title: "Redesigned Groups",
        description:
          "See who’s in your care group, who’s been invited, and what each person chooses to share.",
        impact: "improved",
      },
      {
        title: "A clearer Health Profile",
        description:
          "Explore your Health Score over time and see which readings contributed to it.",
        impact: "improved",
      },
      {
        title: "A new notification scheduler",
        description:
          "Choose the check-ins you want. Kaizen spaces them out and keeps evenings and early mornings quiet.",
        impact: "new",
      },
      {
        title: "Kai checks back",
        description:
          "Log a symptom while it’s fresh. A few days later, Kai can ask whether it cleared up.",
        impact: "improved",
      },
    ],
    sections: [
      {
        heading: "When did that cough start?",
        body: "On Tuesday, you mention a cough to your sister. By the time you see your doctor, neither of you can remember whether it started before or after the weekend. That small detail is easy to lose between visits. It’s also the kind of thing we want a family health assistant to help you remember.",
      },
      {
        heading: "Tell Kai once, then pick up where you left off",
        body: "When Kai asks how you’re doing, tap All good or Log minor issue. For that cough, choose when it started, how severe it feels, and add a note if you want. With Symptom Follow-Ups on, Kai can check back a few days later. Tap Cleared up or Still ongoing.",
        bullets: [
          "Look back at the symptom in your Health Profile timeline. All good responses stay off the timeline.",
          "Choose Save as Health Record if you want to keep a private note in your records.",
          "Turn on Pre-Appointment Reminders for a chance to jot down what you want to mention before a visit.",
        ],
      },
      {
        heading: "Choose what your family can see",
        body: "Maybe your sister helps with appointments and you’d like her to see your calendar. In the redesigned Groups screen, open your care group and look for Who sees what. You can check what others share with you and what you share with the group. You can join with every sharing option off.",
        bullets: [
          "Choose separately for each group whether to share Clinical, Source Data, eligible imported health records, or Google Calendar.",
          "With calendar sharing on, the group sees event titles and times. Private events appear as Busy.",
          "Everyone active in the group can see the categories you turn on, including people who join later. Check the member list before sharing.",
        ],
      },
      {
        heading: "See what went into your Health Score",
        body: "If your score changed this week, open Overall in Health Profile. Switch between Daily, Weekly, and Monthly views, then select a point on the chart to see the score for that period. Expand Sleep, Activity, Cardio, or Weight to see the readings behind it. You can also see when data is missing or out of date.",
      },
      {
        heading: "Make room for the check-ins you want",
        body: "Under Proactive Health Check-ins in your notification settings, choose individual topics or pause them all. The new scheduler limits proactive notifications to one a day and three a week, with quiet hours from 8 p.m. to 9 a.m. Medication and event reminders keep their own schedules.",
        bullets: [
          "Try Weekly Pulse Checks and Symptom Follow-Ups if you want help remembering changes between visits.",
          "Choose Caregiver Check-Ins for reminders you set to check on a family member.",
          "Premium adds report follow-ups, wearable nudges, and research updates on topics you follow.",
        ],
      },
      {
        heading: "Try it in Kaizen Health 1.20.0",
        body: "A good place to start is a conversation with the person who helps you most. Decide what would be useful to share, then open your group together and check that the settings match. Kai can help you keep track of questions for your next visit. AI can make mistakes, so check important health information with your care team.",
        bullets: [
          linkBullet("Get the latest version of Kaizen Health", "/download"),
        ],
      },
    ],
    resources: defaultResources,
  },
  {
    slug: "1-19-2-profile-redesign-and-kaizen-care-card",
    version: "1.19.2",
    title: "A New Profile, and a Kaizen Care Card That Speaks for You",
    summary:
      "Profile is redesigned around the Kaizen Care Card: your allergies, medicines, conditions, and people to call in one place, ready to show a doctor in a locked view. Share it with people in your care group, and edit your profile more easily.",
    publishedAt: "2026-12-06",
    status: "general-availability",
    audience: "everyone",
    tags: [
      "Family sharing",
      "Medication management",
      "Privacy",
      "Profiles",
      "Safety",
      "User experience",
    ],
    highlights: [
      {
        title: "The Kaizen Care Card",
        description:
          "Keep your basics, allergies, medicines, conditions and implants, notes for responders, and people to call on one card in Profile.",
        impact: "new",
      },
      {
        title: "Show doctor",
        description:
          "Open a locked view of your card for a doctor or paramedic, with allergies first and a button to call the people you chose.",
        impact: "new",
      },
      {
        title: "Share your card with your care group",
        description:
          "Choose who in your care group can view your card. They can't edit it, and you can stop sharing at any time.",
        impact: "new",
      },
      {
        title: "A reminder to keep your card current",
        description:
          "Kaizen asks you to review your card every 3 months and marks it when a check is due.",
        impact: "new",
      },
      {
        title: "A redesigned Profile",
        description:
          "Quick tiles for Kai memories, WhatsApp, care groups, and Premium, a compact Connections card, and one Settings card.",
        impact: "improved",
      },
      {
        title: "A clearer Edit profile",
        description:
          "Change your photo, details, and address on one screen, and get a prompt before you leave with unsaved changes.",
        impact: "improved",
      },
    ],
    sections: [
      {
        heading: "If you can't speak for yourself, this card speaks for you",
        body: "The Kaizen Care Card sits at the top of Profile. It is private until you choose to share it. Tap Create medical card to start, then add only what you want on it. You can preview the card as you go, and Kaizen shows how many sections you have added.",
        media: {
          src: "/images/updates/1-19-2-kaizen-care-card.png",
          alt: "A Kaizen Care Card on the Profile screen with Show doctor and Edit card actions, beside the locked doctor view showing blood type, allergies first, and a button to call the first person on the list.",
          width: 1200,
          height: 1686,
          caption: "Images show sample data.",
        },
        bullets: [
          "Basics: date of birth, sex, blood type, and the languages you speak. Kaizen can suggest your date of birth from your profile.",
          "Allergies: what you are allergic to, what happens, how serious it is, and whether you carry an epinephrine pen. You can also mark no known allergies.",
          "Medicines: your active medicines come from Health Records, so you keep one list up to date.",
          "Conditions and implants, and notes for responders, such as difficulty hearing or a mobility aid.",
          "Insurance: a masked reference from Medical Information, showing only the last four digits of your member ID.",
          "People to call: add people from your phone contacts, your care groups, or by hand, and set the order a doctor should call them in.",
        ],
      },
      {
        heading: "Show doctor: a locked view for emergencies",
        body: "Tap Show doctor, or press and hold the card on Profile, to open a view made for a doctor or paramedic. On Profile, you can also tap the card to flip it and see a short medical summary.",
        bullets: [
          "Allergies come first, then medicines, conditions and implants, and the people to call, in your order.",
          "A Call button phones the first person on your list, and each person on the list can be called from the view. Calls use your phone, and Kaizen does not record them.",
          "The view is locked. To leave, press and hold, then confirm it is you with your phone's lock, such as Face ID or a fingerprint.",
          "On iPhone, the screen brightens and stays on while the doctor view is open.",
          "The doctor can switch the view's labels to English, Chinese, or Spanish. What you entered on the card stays as you wrote it.",
          "Each card says who entered the information and when. It reminds the reader to confirm before treatment, because the card is not a medical record.",
        ],
      },
      {
        heading: "Share your card with the people who care for you",
        body: "Under Who can see it, choose which members of your care group can view your card. Sharing is off until you turn it on for a person.",
        bullets: [
          "People you share with can view your card in Kaizen and open it in Show doctor. They cannot edit it.",
          "Access ends automatically if either of you leaves the care group.",
          "Cards shared with you appear behind your own card. Switch between cards, and tap Back to me to return to yours.",
          "Adding someone to People to call only lists who to call. It does not give them access to your card.",
        ],
      },
      {
        heading: "A card that stays current",
        body: "Each card shows when it was last checked. After 3 months, a Check me ribbon appears, and you can mark the card reviewed. If notifications are on, Kaizen sends one reminder when a review is due. The reminder contains no health details.",
      },
      {
        heading: "A redesigned Profile",
        body: "Profile now starts with your Care Card and puts the things you use most within one tap.",
        media: {
          src: "/images/updates/1-19-2-new-profile.png",
          alt: "The redesigned Profile with a Connections card showing four live sources, tiles for Kai remembers, Kai on WhatsApp, Care groups, and Premium, a grouped Settings card, and the new Edit profile photo card.",
          width: 1200,
          height: 1686,
          caption: "Images show sample data.",
        },
        bullets: [
          "Connections shows how many sources are live.",
          "Tiles open Kai memories, Kai on WhatsApp, care groups, and Premium.",
          "Settings are grouped into one card.",
          "Sign out is a labeled button at the bottom of Profile, instead of an icon in the header.",
        ],
      },
      {
        heading: "Edit profile and account deletion",
        body: "Edit profile is rebuilt so your details are easier to change.",
        bullets: [
          "Change your photo with clear progress. If an upload fails, your old photo stays.",
          "If you leave with unsaved changes, Kaizen asks whether to save them.",
          "For accounts in India, the address form lists Indian states and union territories and asks for a PIN code.",
          "Delete account now has its own screen. It lists what is deleted and asks you to confirm that you understand it cannot be undone.",
        ],
      },
      {
        heading: "About the Kaizen Care Card",
        body: "You enter the information on your Care Card, and Kaizen does not verify it. Review your card regularly, and keep your current medicines up to date in Health Records.",
      },
      {
        heading: "Availability",
        body: "This update pairs Kaizen Health App v1.19.2 with backend v1.19.4. Update Kaizen on your supported iPhone or Android device from the App Store or Google Play, then open Profile to create your Kaizen Care Card.",
      },
      {
        heading: "Language support",
        body: "The Kaizen Care Card and the redesigned Profile are available in English only in this release. Support for Spanish, Hindi, Chinese, Korean, and Japanese is rolling out shortly. Until then, these screens appear in English when the app is set to another language. The one exception is the doctor view, whose labels can already be switched to Chinese or Spanish.",
      },
      stayConnectedSection(
        "Tell us what you put on your Kaizen Care Card, whether Show doctor was easy to use, and who you shared your card with.",
      ),
    ],
    resources: defaultResources,
  },
  {
    slug: "1-19-1-health-records-redesign-and-agentic-kai",
    version: "1.19.1",
    title: "Health Records, Redesigned. Kai Does More.",
    summary:
      "Kaizen Health v1.19.1 makes your family's records easier to find, add, and share. Kai can now fill in a medication from your voice, summarize a record, and get you ready for your next visit.",
    publishedAt: "2026-12-04",
    status: "general-availability",
    audience: "everyone",
    tags: [
      "AI insights",
      "Documents",
      "Medication management",
      "Notifications",
      "User experience",
      "Voice",
    ],
    highlights: [
      {
        title: "A Health Records that is easier to use",
        description:
          "Notes, files, medications, and events each have a cleaner layout, and adding a record is one simple flow.",
        impact: "improved",
      },
      {
        title: "Add a medication by talking to Kai",
        description:
          "Say the name, strength, and how you take it, and Kai fills in the form for you to check and save.",
        impact: "new",
      },
      {
        title: "Kai summaries for your records",
        description:
          "Tap Summarize on a record for a plain-language summary, suggested next steps, and questions to ask your care team.",
        impact: "new",
      },
      {
        title: "Prepare for your next visit",
        description:
          "Tap Prepare for visit and Kai builds one pre-visit summary from your recent records and wearable data.",
        impact: "new",
      },
      {
        title: "Notifications open the right record",
        description: "Tap a notification and land on the right record.",
        impact: "fixed",
      },
      {
        title: "A more focused Kai voice",
        description:
          "Kai's voice assistant stays focused on health and care questions.",
        impact: "improved",
      },
    ],
    sections: [
      {
        heading: "A Health Records that is easier to use",
        body: "Notes, files, medications, and events each have a cleaner layout. Adding a record is one simple flow:",
        media: {
          src: "/images/updates/1-19-1-health-records.png",
          alt: "The redesigned Health Records list with search, filters, and grouped records, and a medication schedule that Kai filled in from a voice recording.",
          width: 1200,
          height: 1686,
          caption: "Images show sample data.",
        },
        bullets: [
          "Choose who the record is about.",
          "Add a title.",
          "Attach a scan, photo, file, or voice recording.",
          "Decide whether to share it with a group or keep it private.",
        ],
      },
      {
        heading: "Add a medication by talking to Kai",
        body: "Say the name, strength, and how you take it, and Kai fills in the form. Check what Kai heard against your label, then save.",
        bullets: [
          "The new schedule reads like a sentence.",
          "Dose and refill reminders keep you on track.",
          "Kaizen warns you if an amount looks higher than usual.",
        ],
      },
      {
        heading: "Summaries for your records",
        body: "Tap Summarize on a record and Kai gives you a plain-language summary, suggested next steps, and questions to ask your care team. You can share the summary with family or a caregiver.",
        media: {
          src: "/images/updates/1-19-1-summary-visit-prep.png",
          alt: "A Kai summary of a blood test with low hemoglobin and ferritin flagged, and a visit prep card with questions to ask at an upcoming primary care follow-up.",
          width: 1200,
          height: 1812,
          caption: "Images show sample data.",
        },
        bullets: [
          "Names, birth dates, and ID numbers are left out of a shared summary.",
          "Your original file stays private.",
        ],
      },
      {
        heading: "Be ready for your next appointment",
        body: "Tap Prepare for visit. Kai reads your recent notes, files, medications, and wearable data, builds one pre-visit summary, and notifies you when it is ready. Your event reminder will nudge you to prepare, too.",
      },
      {
        heading: "Also in 1.19.1",
        body: "Smaller changes that make the app work better day to day.",
        bullets: [
          "Notifications: tap a notification and land on the right record.",
          "Kai voice: Kai's voice assistant stays focused on health and care questions.",
          "Languages: Kaizen Health is available in English, Spanish, Hindi, Chinese, Korean, and Japanese.",
        ],
      },
      {
        heading: "About Kai summaries and visit prep",
        body: "Kai summaries and visit prep use AI and can be inaccurate. Always check important details with your care team and the original document. Free accounts have a daily Kai limit; Premium is unlimited.",
      },
      {
        heading: "Availability",
        body: "This update pairs Kaizen Health App v1.19.1 with backend v1.19.3. Update Kaizen on your supported iPhone or Android device from the App Store or Google Play.",
      },
      stayConnectedSection(
        "Tell us how the new Health Records feels, whether adding a medication by voice saved you time, and how Kai's summaries and visit prep worked for your last appointment.",
      ),
    ],
    resources: defaultResources,
  },
  {
    slug: "1-18-2-new-onboarding-and-group-invite-links",
    version: "1.18.2",
    title: "A Warmer Welcome, and an Easier Way to Bring Family In",
    summary:
      "A new onboarding walks you through who you care for, starts your family group, and shows what Kaizen can do. Invite people to a group with one link or QR code, and a new public join page helps them get started.",
    publishedAt: "2026-11-11",
    status: "general-availability",
    audience: "everyone",
    tags: ["Family sharing", "Relationships", "User experience"],
    highlights: [
      {
        title: "A new onboarding built around your family",
        description:
          "Tell Kaizen who you are caring for, add a few details about you, and see how health data, shared records, reminders, and Kai work before you finish.",
        impact: "new",
      },
      {
        title: "Create your family group while you sign up",
        description:
          "Name your family group during onboarding and invite people right away, or do it later from the Groups tab.",
        impact: "new",
      },
      {
        title: "Invite with a link or QR code",
        description:
          "Share one invite link, or show a QR code in person. You can reset the link at any time, and people who already joined stay in the group.",
        impact: "new",
      },
      {
        title: "A join page for people without the app",
        description:
          "Opening an invite link on the web shows who invited you and which group you are joining, then points you to the app.",
        impact: "new",
      },
      {
        title: "Joining a group works as expected",
        description:
          "Joining a group now records your agreement to share and your answer about how you are related together, so one cannot be saved without the other.",
        impact: "fixed",
      },
      {
        title: "More relationships to choose from",
        description:
          "Relationship choices now include aunt or uncle, niece or nephew, cousin, parent-in-law, child-in-law, and sibling-in-law.",
        impact: "improved",
      },
    ],
    sections: [
      {
        heading: "An onboarding that starts with the people you care for",
        body: "New accounts now move through a short, guided onboarding with a progress indicator and an illustration for each step. If you leave part way, Kaizen picks up where you stopped. The steps run in this order:",
        bullets: [
          "Who are you caring for? Choose everyone who applies: yourself, a parent, your partner, your child, or someone else.",
          "A little about you. Kai and your Health Score use your age and sex to read your numbers correctly.",
          "Your family circle. Create a group, then invite the people you care for. Each person chooses what they share.",
          "Health data, shared records, reminders, and Kai. Short previews show what each one does for your family.",
          "A last step to read the medical disclaimer.",
        ],
      },
      {
        heading: "Start your family circle on day one",
        body: "The family step lets you name a group and create it during onboarding. If you already have a group, Kaizen says so and points you to the Groups tab instead of creating a second one. If you arrived from an invite link, you finish setting up first and your group invitation opens next.",
      },
      {
        heading: "Invite people with a link or QR code",
        body: "Open a group you own and choose Invite. Sharing a link or QR code is now the default, and inviting by email is one tap away. The link is personal to your group. You can reset it at any time, which stops the old link and QR code from working at once.",
        bullets: [
          "Share the link in any app, copy it, or show the QR code to someone beside you.",
          "Anyone who opens the link in Kaizen Health sees a confirmation that names who invited them and which group they are joining.",
          "When someone joins, the group's members can see their name and email address. They are asked about sharing medical records after they join.",
          "A person who joins by link has no relationship set yet. You can set how you are related from the People tab.",
          "Joining by link needs a verified email address, so people who are new to Kaizen sign up and verify first.",
        ],
      },
      {
        heading: "A public page for people who are not in the app yet",
        body: "An invite link also works in a web browser. The join page shows the group name and the first name of the person who invited you, and sends you to the App Store or Google Play. After you install Kaizen, sign up, and verify your email, open the same link again to join.",
        bullets: [
          "The page names the group and the inviter only to the person who opens the link. Link previews in chats stay generic.",
          "If a link has been reset, or the group no longer exists, the page tells you to ask the group owner for a new link or QR code.",
        ],
      },
      {
        heading: "Fixes for joining and relationships",
        body: "Joining a group now saves your agreement to share and your relationship answer in a single step. If the relationship you chose conflicts with an answer already given, Kaizen shows you the conflict instead of a success message. The group screen also no longer shows an empty relationship label for someone who joined by link and has no relationship set yet.",
      },
      {
        heading: "Availability",
        body: "This update pairs Kaizen Health App v1.18.2 with backend v1.18.7. Update Kaizen on your supported iPhone or Android device. New onboarding appears for accounts that have not finished it, and invite links work from any group you own.",
      },
      stayConnectedSection(
        "Tell us how the new onboarding felt, whether the invite link and QR code made it easier to bring family in, and which relationships we should add next.",
      ),
    ],
    resources: defaultResources,
  },
  {
    slug: "1-18-1-widget-refresh-notification-badge-and-protected-chat",
    version: "1.18.1",
    title: "A Fresher Widget, a Clearer Badge, and Better Protected Chat",
    summary:
      "The iOS widget now refreshes on its own each morning, the app icon badge counts what you have not seen, and Protected Chat gives you clearer controls and a steadier audio player.",
    publishedAt: "2026-11-09",
    status: "general-availability",
    audience: "everyone",
    tags: ["iOS", "Notifications", "Privacy", "User experience", "Widgets"],
    highlights: [
      {
        title: "A widget that refreshes without opening the app",
        description:
          "If you use the Kaizen widget on iPhone, it now updates itself each morning with your latest health data.",
        impact: "improved",
      },
      {
        title: "Widget buttons open the right screen",
        description:
          "Tapping a widget button now opens that screen, instead of landing on Home when Kaizen was closed.",
        impact: "fixed",
      },
      {
        title: "A badge that matches what you have not seen",
        description:
          "The app icon shows a count for new notifications and clears when you open your notifications.",
        impact: "new",
      },
      {
        title: "Clearer Protected Chat controls",
        description:
          "Protected Chat now tells you how to return to your Journey chat and lets you start a new chat from the thread.",
        impact: "improved",
      },
      {
        title: "A steadier audio player",
        description:
          "Audio attachments show their length and resume from where you paused.",
        impact: "fixed",
      },
      {
        title: "Your own records join your normal chat",
        description:
          "A record confirmed as yours no longer keeps a conversation in Protected Chat for good.",
        impact: "fixed",
      },
    ],
    sections: [
      {
        heading: "A widget that stays current",
        body: "The Kaizen widget used to show whatever the app last saved, so it could go stale until you opened Kaizen. Now, if the widget is on your Home Screen, Kaizen refreshes it each morning at about 8:00 AM your local time. It syncs your health data first, then updates the widget.",
        bullets: [
          "If your last successful health sync is two or more days old, the widget says how long ago it was updated.",
          "Kaizen tells us only whether the widget is installed and your time zone, so we send the morning refresh only to people who use it.",
          "Widget buttons open the screen you tap, such as Chat, even when Kaizen was fully closed.",
        ],
      },
      {
        heading: "A badge that clears when you look",
        body: "The count on the Kaizen icon now follows your notifications. It goes up when a new notification arrives and clears once you open your notifications in the app. If a notification fails to send, it does not add to the count.",
      },
      {
        heading: "More control in Protected Chat",
        body: "Protected Chat keeps a conversation about a shared record or file out of your Kai memory. This release makes it easier to use and more accurate about when it applies.",
        bullets: [
          "A hint explains how to go back to your Journey chat: tap the temporary chat icon at the top.",
          "A Start a new chat action is available from the protected thread.",
          "The banner now says Kai will not assume the record or file is about you, wording that fits both records and files.",
          "A record confirmed as yours joins your normal conversation. Anything not confirmed as yours stays protected.",
          "The audio player on attachments shows play and pause, the file name, and the time, and continues from where you paused.",
        ],
      },
      {
        heading: "Behind the scenes",
        body: "Older conversations that include source cards now load reliably in chat history. A card saved in an older format is upgraded when it can be, and a card that cannot be shown is skipped without hiding the rest of the page. Kai on WhatsApp also sends at most one limit notice, such as a wait or capacity message, per hour, so a long run of messages does not trigger a long run of replies.",
      },
      {
        heading: "Availability",
        body: "This update pairs Kaizen Health App v1.18.1 with backend v1.18.5. The widget refresh applies to iPhone users with the Kaizen widget added to their Home Screen. Update from the App Store or Google Play to receive the latest improvements.",
      },
      stayConnectedSection(
        "Tell us whether the widget stays current for you, and what would make Protected Chat clearer.",
      ),
    ],
    resources: defaultResources,
  },
  {
    slug: "1-18-0-relationships-whatsapp-and-kai-records",
    version: "1.18.0",
    title: "Kaizen Now Knows How Your Family Fits Together",
    summary:
      "Say how you're related to the people you share with, and settle it together in a new People screen. Kai can now save notes and events from a chat or a call, Kai arrives on WhatsApp, and Protected Chat keeps shared files out of your memory.",
    publishedAt: "2026-10-28",
    status: "general-availability",
    audience: "everyone",
    tags: [
      "AI insights",
      "Documents",
      "Family sharing",
      "Memory",
      "Premium",
      "Privacy",
      "Relationships",
      "User experience",
      "WhatsApp",
    ],
    highlights: [
      {
        title: "Say how you're related, and agree on it",
        description:
          "Choose how someone is related to you when you invite them or join a group. The other person confirms, so both of you agree on the answer.",
        impact: "new",
      },
      {
        title: "A People screen for every relationship",
        description:
          "See everyone you share with, who still needs to answer, and where two answers disagree. Set or change a relationship at any time.",
        impact: "new",
      },
      {
        title: "Kai saves notes and events for you",
        description:
          "Ask Kai in chat or on a voice call to save a note or add an event. A chip confirms it, and a source card opens the record.",
        impact: "new",
      },
      {
        title: "Kai on WhatsApp",
        description:
          "Connect your WhatsApp number to chat with Kai, send photos and PDFs to save as records, and send voice notes.",
        impact: "new",
      },
      {
        title: "Protected Chat for shared files",
        description:
          "Discuss a file from another app with Kai without adding anything from the conversation to your memory.",
        impact: "new",
      },
      {
        title: "Only the right groups when you share",
        description:
          "Group pickers now list only groups you have joined and agreed to share with.",
        impact: "fixed",
      },
      {
        title: "More dependable subscriptions",
        description:
          "Cancellations made with Apple are recognized more quickly, and Manage Subscription no longer shows stale details.",
        impact: "improved",
      },
      {
        title: "A livelier welcome screen",
        description:
          "A redesigned landing screen with motion introduces Kaizen the first time you open the app.",
        impact: "improved",
      },
    ],
    sections: [
      {
        heading: "Why relationships matter",
        body: 'Families rarely share one tidy list of names. Your mother is also your child\'s grandmother. Two people can share a first name. A nickname can mean different people in different homes. When you ask for "my sister\'s latest results" or keep a record about "Dad," the first question is always the same: who do you mean? Version 1.18.0 gives Kaizen a clear, shared answer to that question, so it does not have to guess when the details are health details.',
        bullets: [
          "Names alone are not enough. A confirmed relationship tells Kaizen who someone is to you, even when two people in your groups share a name.",
          "Health information needs care. A wrong guess about whose record is whose can mix up one person's medications, results, or history with another's. Agreed relationships reduce that risk.",
          "Both people have a say. A relationship is a statement about two people, so one person cannot assign it alone. It counts only when the other person agrees.",
          "Kaizen does not infer. If you and your cousin are both someone's children, Kaizen does not decide how you are related to each other. Each relationship is stated by one person and confirmed by the other.",
          "It never changes who can see your health information. Choosing or confirming a relationship does not change group membership or health-sharing consent. Those stay separate decisions.",
        ],
      },
      {
        heading: "Say how you're related when you invite or join",
        body: 'Inviting someone to a group now includes a How you\'re related field. Pick a relationship, and the person you invite is asked to confirm it. When they open the invitation, they see your answer in plain words, such as "Karla says she is your parent. Is that right?" They can say Yes, change it, or answer later.',
        bullets: [
          "The invitation tells you what happens next: your relationship is confirmed when the other person agrees, and Kai relies on it only after you both agree.",
          "If the person who invited you changes their answer while you are looking at the invitation, the app tells you before you join, so you can check the new answer first.",
          "Answering is optional when you join. If you skip it, you can answer later from People.",
          "To confirm a relationship, your email must be verified. If it is not, the app asks you to verify it first.",
          "Pending invitees cannot be assigned a relationship until they have joined.",
        ],
      },
      {
        heading: "People: see everyone, settle anything unresolved",
        body: "A new People screen in the Groups tab shows how you are related to everyone you share with. It appears once you share with someone. Each person shows a clear status, so you always know whether you need to do something.",
        bullets: [
          "Statuses: Confirmed, Needs your answer, Waiting for the other person, or Not set.",
          "Use the Everyone and Needs action filters to jump straight to what is waiting for you. The Needs action count shows how many.",
          "If you and someone else chose different answers, People says so neutrally and lets you choose again. Neither answer is treated as the correct one.",
          "When everything is settled, People tells you everyone is set. Large families load in pages with a Show more people button.",
          "If someone has not added their name yet, People explains that you can set the relationship once they do.",
        ],
      },
      {
        heading: "Set or change a relationship at any time",
        body: 'You do not have to finish everything during setup. Open a member\'s menu in a group and choose Set relationship to say "This person is my..." and pick from relationships such as parent, sibling, child, partner, grandparent, cousin, and in-laws. If you are setting several, the sheet moves through the people one at a time and lets you skip any of them without saving anything.',
        bullets: [
          "Changing an existing answer asks the other person to confirm again. Until they agree, Kai does not use the new relationship.",
          "Saving the same answer twice, such as after a poor connection, does not create duplicates or send extra requests.",
          "You can only manage relationships that involve you. You cannot set how two other people are related.",
          "The person who invited you, and people you invited, are handled directly in your group member list, so those changes apply right away without a separate confirmation.",
          "Relationship names are written from your point of view, with pronoun-aware wording in requests, so each person sees the relationship described the right way round.",
        ],
      },
      {
        heading: "Ask Kai to save a note or an event",
        body: 'Kai can now save for you what you ask it to save, in text chat and on voice calls. Say "save a note that Mom\'s cardiology appointment moved" or "add an event for Friday at 3 PM," and Kai creates the record. A Note saved or Event saved chip appears, and a source card opens the record so you can check it.',
        bullets: [
          "Kai saves only when you clearly ask. If a detail is missing, such as the date or time of an event, Kai asks a short question instead of guessing.",
          "If you give a start time but no end time, Kai uses one hour and tells you it did.",
          "Records saved by Kai belong to you. Kai does not share them with groups or tag other members for you.",
          "During a voice call, a brief toast confirms each saved record without interrupting the conversation.",
          "Saving is turned off in Temporary chat and Protected Chat, which promise to leave no trace.",
        ],
      },
      {
        heading: "Kai on WhatsApp",
        body: "You can now reach Kai from WhatsApp. Open Profile, choose WhatsApp, and tap Connect WhatsApp. Send the one-time code to Kaizen from your WhatsApp number, and the number is linked to your account. The code works once and expires in 10 minutes. You can also start from WhatsApp and add an email to your Kaizen account later.",
        bullets: [
          "Chat with Kai about general health questions, and send photos or PDFs to save as records marked as yours.",
          "Send a voice note, and Kai transcribes it and replies.",
          "To keep your stored health information off WhatsApp, Kai there does not read your saved records or memories. Ask in the app for answers that depend on them.",
          "Files saved from WhatsApp open through a link that asks for a PIN you set on a secure Kaizen page. You never type your PIN into the chat.",
          "Reply STOP to pause messages and START to resume. You can also ask for an export of your data or delete your data from WhatsApp.",
          "Profile shows your linked number and how many records were saved through WhatsApp.",
          "Unlinking asks what to do with those records: keep them, or delete them with the link. Your WhatsApp chat history and PIN are always removed.",
          "If your WhatsApp account and email account are the same person, you can sign in to combine them. Kaizen asks for your password first and tells you that combining cannot be undone.",
        ],
      },
      {
        heading: "Protected Chat for shared files",
        body: "When you share a file from another app to Kaizen, you can now choose whether to talk to Kai about it privately or add it to your Health Records. Talking about it starts a Protected Chat. A banner says whose record it appears to be, or that Kai is not assuming it is yours, and Kai does not add details from the conversation to your memory.",
        bullets: [
          "Turn Protected Chat off at any time. Messages already sent stay protected. New messages in that thread may then be saved to memory.",
          "Choosing Add to Health Records saves the file with your health records instead.",
        ],
      },
      {
        heading: "Clearer sharing, and stronger protection for groups",
        body: "When you save a note, file, medication, or event, the group picker now lists only groups you have joined and agreed to share with, instead of groups you have not accepted. Server-side checks for group membership and consent are also stricter, so invitations, joining, and sharing follow the same rules wherever they start.",
      },
      {
        heading:
          "A livelier welcome, steadier subscriptions, and everyday polish",
        body: "The landing screen has a new design with motion and family portraits, giving first-time visitors a clearer picture of what Kaizen is for. Subscriptions are also steadier. Kaizen now hears about cancellations from Apple sooner, and Manage Subscription no longer shows outdated state or an account you are not signed in to.",
        bullets: [
          "Kai finds saved memories more reliably when they involve dates.",
          "A first-time chat now refreshes correctly instead of showing a stale screen.",
          "The Android navigation bar sizes itself correctly on more devices.",
          "Deleting your account now also covers voice-conversation data and WhatsApp data.",
          "Sign-in and other core libraries were upgraded under the hood.",
        ],
      },
      {
        heading: "Availability",
        body: "Kaizen Health v1.18.0 is available for supported iPhone and Android devices from the App Store and Google Play. Relationships appear in the Groups tab once you share with someone, and each person you invite must confirm theirs from their own account. WhatsApp access is rolling out gradually, so it may not be open for every account yet.",
      },
      stayConnectedSection(
        "Tell us how setting relationships works for your family, what Kai should be able to save next, and how WhatsApp fits into your day.",
      ),
    ],
    resources: defaultResources,
  },
  {
    slug: "1-17-0-kai-voice-and-health-record-context",
    version: "1.17.0",
    title: "Kai Gets a Voice, and Your Answers Get More Context",
    summary:
      "Talk with Kai in a live voice conversation, follow the records behind memory-based answers, and use web search on every plan. Refreshed onboarding and clearer health charts round out the update.",
    publishedAt: "2026-10-05",
    status: "general-availability",
    audience: "everyone",
    tags: [
      "AI insights",
      "Documents",
      "Health data",
      "Memory",
      "User experience",
      "Voice",
    ],
    highlights: [
      {
        title: "Talk with Kai",
        description:
          "Start a live voice conversation from your Journey chat, follow the transcript as you talk, and return to the saved conversation afterward.",
        impact: "new",
      },
      {
        title: "Choose Kai's voice",
        description:
          "Preview 12 voices and choose your conversation language in Voice settings.",
        impact: "new",
      },
      {
        title: "See the memories behind an answer",
        description:
          "New source cards in chat show the saved memories Kai cites. Tap a card to open the original record or your memory controls.",
        impact: "new",
      },
      {
        title: "More useful health-record context",
        description:
          "Improved text extraction from scans and PDFs helps Kai use details from eligible records you've chosen to add to memory.",
        impact: "improved",
      },
      {
        title: "Web search on every plan",
        description:
          "Kai can now look up information on the web in both text and voice conversations for free and premium accounts.",
        impact: "improved",
      },
      {
        title: "An easier start and clearer charts",
        description:
          "Refreshed welcome, sign-in, and email verification screens make getting started clearer. Health Score charts show trends in chronological order.",
        impact: "improved",
      },
    ],
    sections: [
      {
        heading: "A conversation you can speak",
        body: "Kai now supports live voice conversations alongside text chat. Open a Journey conversation and tap the microphone when the message box is empty. Ask a health question, follow up aloud, and see your words and Kai's replies in a live transcript. When you finish, the conversation is saved in the same Journey chat so you can revisit it or continue by typing.",
        bullets: [
          "Mute your microphone or end the conversation from the voice screen.",
          "See when Kai is listening, speaking, or checking information, with a responsive voice waveform.",
          "Voice is available to free and premium accounts, with a daily time allowance based on your plan. The voice screen shows your remaining time.",
          "Allow microphone access when prompted to start talking with Kai.",
        ],
      },
      {
        heading: "Make Kai's voice your own",
        body: "Voice settings let you preview 12 voices before choosing one, and select your conversation language. The language preference is shared with text chat. Applying new settings during a call saves the conversation so far and starts a new call with your choices.",
        bullets: [
          "On supported iPhones, a Live Activity shows the call's status on the Lock Screen and Dynamic Island.",
          "On Android, an ongoing call notification supports conversations while Kaizen is in the background.",
        ],
      },
      {
        heading: "Understand what Kai used from your records",
        body: "When Kai cites a saved memory in a text answer, a source card now appears below the reply. Memories from a document link back to that record; memories from a conversation open your memory controls. This makes it easier to review the context behind an answer and correct a detail when needed.",
        bullets: [
          "Memory sources appear alongside web sources when an answer uses both.",
          "Premium voice conversations can also draw on relevant saved memories when memory referencing is enabled.",
          "Your existing memory settings continue to control whether Kai can reference saved information.",
        ],
      },
      {
        heading: "More useful context from scans and PDFs",
        body: "Document reading now combines text extraction and OCR for scans, images, and PDFs, helping Kai retain relevant details from records added to memory. The updated extraction keeps context such as dates, medication details, and measurement units together, and distinguishes your own history from references to other people.",
        bullets: [
          "Adding document information to Kai memory remains a premium feature and requires a record verified as your own.",
          "Automatic additions follow your document-to-memory setting; uploading a record does not turn that setting on.",
          "Records tagged to a shared member are not added to your personal Kai memory through this flow.",
        ],
      },
      {
        heading: "Web search for free and premium accounts",
        body: "Web search is now available on every plan in both text chat and voice conversations. Kai can look up information when a question needs it, and text answers can include links to the web sources used. Premium memory features remain separate from web-search access.",
      },
      {
        heading: "A clearer start, and everyday polish",
        body: "New welcome, sign-in, and sign-up screens introduce Kaizen with a refreshed design. A dedicated email verification screen helps you resend the verification email, check your status, and return to the app from a verification link. Updated Health Score charts arrange daily, weekly, and monthly trends chronologically and make chart navigation easier.",
        bullets: [
          "Refreshed launch artwork and an animated logo make opening Kaizen feel more consistent.",
          "Saved voice conversations handle message breaks more consistently, making longer replies easier to follow in chat history.",
          "The Zocdoc shortcut is now shown only when the app identifies a U.S. App Store storefront.",
        ],
      },
      {
        heading: "Availability",
        body: "This update pairs Kaizen Health App v1.17.0 with backend v1.17.4. Update Kaizen on your supported iPhone or Android device to try voice conversations and the new chat source cards. Voice time allowances depend on your plan; saved-memory referencing and document-to-memory features require premium access.",
      },
      stayConnectedSection(
        "Tell us how talking with Kai fits into your day, whether the new source cards help you review an answer, and what you would like us to improve next.",
      ),
    ],
    resources: defaultResources,
  },
  {
    slug: "1-16-0-oura-integration-and-kai-memory",
    version: "1.16.0",
    title: "Your Health Context, More Connected and More in Your Control",
    summary:
      "Oura joins Apple Health and Health Connect in a redesigned Data Sources, while a reorganized daily health view, editable Kai memories, and a new Saved Articles library make your health picture easier to understand and control.",
    publishedAt: "2026-08-10",
    status: "general-availability",
    audience: "everyone",
    tags: [
      "AI insights",
      "Documents",
      "Health data",
      "Memory",
      "Privacy",
      "Wearables",
    ],
    heroImage: "/images/updates/1-16-0-oura-and-kai-memory.png",
    heroImageAlt:
      "Kaizen Health update artwork showing an Oura ring alongside Steps and Active Energy cards sourced from Oura.",
    heroImageWidth: 1080,
    heroImageHeight: 1080,
    highlights: [
      {
        title: "Oura in Data Sources",
        description:
          "Health Permissions is now Data Sources. Connect Oura alongside Apple Health or Health Connect, see sync status, and start a manual sync.",
        impact: "new",
      },
      {
        title: "See what Kai remembers",
        description:
          "A Memory saved or Memory updated indicator appears in chat. Tap it to review the exact details Kai will remember.",
        impact: "new",
      },
      {
        title: "Edit and manage memories",
        description:
          "Create memories up to 2,000 characters, edit individual memories, and choose which one to edit when several are created together.",
        impact: "new",
      },
      {
        title: "Save health insights",
        description:
          "Bookmark articles from Discover Health Insights and revisit them anytime from a new Saved Articles library.",
        impact: "new",
      },
      {
        title: "A clearer daily Source Data view",
        description:
          "Kaizen reorganizes activity, heart & lungs, body, and sleep metrics with source labels and easier day-by-day navigation.",
        impact: "improved",
      },
      {
        title: "Confirm who a record is about",
        description:
          "Kaizen now asks whether a note, file, medication, event, or scanned document is about you or someone else before it can reach your Kai memory.",
        impact: "new",
      },
    ],
    sections: [
      {
        heading: "Connect Oura in a redesigned Data Sources",
        body: "Health Permissions is now Data Sources, a single place to connect and manage the services that contribute to your health picture. Alongside Apple Health on iPhone and Health Connect on Android, you can now connect Oura, see its connection and sync status, and start a manual sync across your connected sources.",
        bullets: [
          "Data Sources shows whether each connected source (Apple Health, Health Connect, or Oura) is currently connected.",
          "For Oura, see sync status and how recently your data was synced, and start a manual sync anytime.",
          "Manage your Oura connection with two separate choices: disconnect while keeping health data already imported, or disconnect and request deletion of data imported directly from Oura.",
          "Connecting Oura can return you to Kaizen automatically once the connection completes.",
        ],
      },
      {
        heading: "A clearer daily view of your health data",
        body: "The daily Source Data view is reorganized into Activity, Heart & Lungs, Body, and Sleep sections, with cards for steps, active energy, exercise time, stand time, heart rate, blood oxygen, weight, and time asleep. Move backward and forward by day, up to the most recent day with synced data.",
        bullets: [
          "Each available metric can show its source (Apple Health, Health Connect, Oura, or imported data), so you know where a number came from.",
          "Clearer empty, loading, historical, and latest-data states make the screen easier to read at every point.",
          "Light and dark themes received updated card styling.",
        ],
      },
      {
        heading: "Save the health insights you want to revisit",
        body: "Health-news cards in Discover Health Insights have a new look, with publisher identity, an article image, publication date, and a short summary alongside Read, Share, and Save actions. A new Saved Articles destination in Profile collects everything you bookmark.",
        bullets: [
          "Save or unsave an article directly from the Discover Health Insights feed.",
          "Find your saved reading anytime in Saved Articles, with pagination, pull-to-refresh, retry, and empty states.",
          "Saved articles are tied to your signed-in Kaizen account.",
          "Article pages also received mobile WebView improvements, including better scrolling and content sizing on Android.",
        ],
      },
      {
        heading: "See what Kai remembers, and edit it anytime",
        body: "When a conversation leads Kai to save or update a memory, you'll now see a Memory saved or Memory updated indicator on the assistant's message. Tap it to open a detail sheet showing exactly what Kai will remember, with a direct link to Manage Memories.",
        bullets: [
          "Create memories up to 2,000 characters, up from 200.",
          "Edit an individual memory, and choose which one to edit when several were created together.",
          "Continue deleting individual memory groups or all memories at once.",
          "Edit flows handle unsafe or unclear edits, conflicts, and memories that no longer exist.",
        ],
      },
      {
        heading: "Knowing who a record is about",
        body: "When you create or edit a note, file, medication, or event (or scan a document), Kaizen now asks whether the record is about you or someone else, and lets you optionally identify who. Only records confirmed as your own are eligible to be added to your Kai memory.",
        bullets: [
          "Records about someone else stay in Documents but are not added to either person's Kai memory through this flow.",
          "Kaizen flags existing records that haven't yet been verified or that belong to someone else.",
          "Document-to-memory extraction now clearly indicates when a premium plan is required.",
        ],
      },
      {
        heading: "Clearer guidance for partial Android health access",
        body: "Kaizen now distinguishes between no Health Connect access and partial access. When some health metrics aren't available, Home can explain that your Health Score is using limited data, name the missing categories, and link you to review your health access. Upload flows also respect the Android permissions you've actually granted, reducing attempts to read data you haven't shared.",
      },
      {
        heading: "Additional polish",
        body: "This release also improves scrolling in article and OAuth WebViews on Android, refines article card height and loading skeletons, improves Oura connection error and cancellation handling, and adds new feature copy in English, Spanish, Hindi, Japanese, Korean, and Simplified Chinese.",
      },
      {
        heading: "Availability",
        body: "Kaizen Health v1.16.0 is available for supported iPhone and Android devices. Update from the App Store or Google Play to connect Oura, explore the redesigned Source Data view, save articles, and review the latest Kai memory controls.",
      },
      stayConnectedSection(
        "Tell us how Oura, Saved Articles, and the new memory controls fit into your family's health routine, and what you would like us to build next.",
      ),
    ],
    resources: defaultResources,
  },
  {
    slug: "1-15-1-guided-experience-and-premium-updates",
    version: "1.15.1",
    title: "Clearer Guidance and an Easier Path to Premium",
    summary:
      "Refreshed in-app tours, a simpler premium subscription experience, more accurate active-medication views, and a modernized Android launch experience make Kaizen easier to use from the first tap.",
    publishedAt: "2026-07-23",
    status: "general-availability",
    audience: "everyone",
    tags: [
      "Android",
      "Medications",
      "Performance",
      "Premium",
      "User experience",
    ],
    highlights: [
      {
        title: "Clearer guided tours",
        description:
          "Redesigned tour tooltips improve readability and make it easier to move back, continue, skip, or finish while learning your way around Kaizen.",
        impact: "improved",
      },
      {
        title: "Simpler premium plans",
        description:
          "A new bottom-sheet plan experience makes pricing, included benefits, and the recommended option easier to compare before subscribing.",
        impact: "improved",
      },
      {
        title: "More reliable subscriptions",
        description:
          "Updated purchase and restore handling gives premium subscribers a steadier checkout and account-management experience.",
        impact: "improved",
      },
      {
        title: "Accurate active-medication views",
        description:
          "Home and widget summaries now exclude inactive or ended medications so the information at a glance better reflects current care.",
        impact: "fixed",
      },
      {
        title: "Modernized Android launch",
        description:
          "Updated splash artwork and edge-to-edge display support create a more polished experience when opening and using Kaizen on Android.",
        impact: "improved",
      },
    ],
    sections: [
      {
        heading: "A friendlier introduction to Kaizen",
        body: "Kaizen Health v1.15.1 refreshes the guided tours that introduce key parts of the app. The new tooltip design is easier to read and gives each action more room, helping new and returning users move through guidance at their own pace.",
        bullets: [
          "Clear Previous and Next controls make it easier to review each step.",
          "Skip and Finish actions are easier to find when you are ready to continue on your own.",
          "Improved spacing, contrast, and sizing keep guidance readable across supported screen sizes.",
        ],
      },
      {
        heading: "Premium choices, explained more clearly",
        body: "The premium experience now opens in a focused bottom sheet that puts plan differences, monthly pricing, and included benefits in one scannable view. A recommended-plan label and clearer call to action help you make a confident choice without leaving the flow.",
        bullets: [
          "Switch between Duo and Family plans with a simpler plan selector.",
          "Review included benefits in a clean checklist.",
          "See pricing and billing details alongside the subscription action.",
          "Purchase progress and secure-checkout messaging provide clearer feedback.",
        ],
      },
      {
        heading: "Stronger subscription management",
        body: "Behind the redesigned premium screen, Kaizen now uses an updated in-app purchase service. The purchase and restore flows have been strengthened so premium access is recognized more consistently across supported devices.",
        bullets: [
          "Updated purchase handling reduces duplicate actions while checkout is in progress.",
          "Improved restore behavior refreshes premium status after a successful restoration.",
          "Refreshed subscription infrastructure keeps Kaizen aligned with current store requirements.",
        ],
      },
      {
        heading: "Medication summaries that reflect what is active",
        body: "Medication information on Home and in supported widgets now filters out records that are inactive or have already ended. This keeps current medications in focus and prevents older records from inflating active-medication counts.",
      },
      {
        heading: "A more polished Android experience",
        body: "Android users will see updated splash-screen artwork when Kaizen starts. Edge-to-edge display is now enabled as well, allowing the app to make better use of the full screen on modern Android devices.",
      },
      {
        heading: "Additional polish",
        body: "This release also includes small layout and interface refinements, including improved spacing in Health Score contributor views, plus general stability work supporting the updated experiences.",
      },
      {
        heading: "Availability",
        body: "Kaizen Health v1.15.1 is available for supported iPhone and Android devices. Update from the App Store or Google Play to receive the latest improvements.",
      },
      stayConnectedSection(
        "Tell us how the refreshed tours and premium experience feel, and what you would like us to make easier next.",
      ),
    ],
    resources: defaultResources,
  },
  {
    slug: "1-15-0-home-screen-widgets",
    version: "1.15.0",
    title: "Your Family's Health, Right on Your Home Screen",
    summary:
      "Three new iPhone widget sizes bring your Health Score, Kai insights, Care Circle, medications, events, and favorite Kaizen shortcuts into view without opening the app.",
    publishedAt: "2026-07-16",
    status: "general-availability",
    audience: "everyone",
    tags: [
      "AI insights",
      "Care Circle",
      "Health Score",
      "iOS",
      "Performance",
      "Widgets",
    ],
    heroImage: "/images/updates/1-15-0-home-screen-widgets.png",
    heroImageAlt:
      "Kaizen Health's small, medium, and large iPhone Home Screen widgets displayed over a family photo.",
    highlights: [
      {
        title: "Three Home Screen layouts",
        description:
          "Choose a small, medium, or large Kaizen Health widget based on how much information you want at a glance.",
        impact: "new",
      },
      {
        title: "Your latest Health Score",
        description:
          "Keep your most recent Health Score visible on your iPhone Home Screen and tap through when you want more detail.",
        impact: "new",
      },
      {
        title: "Kai insights at a glance",
        description:
          "See a concise view of personalized health signals, including the areas that may deserve your attention.",
        impact: "new",
      },
      {
        title: "Care Circle visibility",
        description:
          "The large widget shows up to six favorite family members and their latest available Health Scores.",
        impact: "new",
      },
      {
        title: "Faster paths into Kaizen",
        description:
          "Tap widget content and shortcuts to open Home, Documents, Kai chat, Health Profiles, and relevant event details.",
        impact: "new",
      },
      {
        title: "Latest GPT models",
        description:
          "Kai's GPT-powered experience now runs on the latest model lineup, alongside reliability and bug fixes behind the scenes.",
        impact: "improved",
      },
    ],
    sections: [
      {
        heading: "Home Screen Widgets are here",
        body: "Kaizen Health v1.15.0 makes it easier to stay connected to your own health and your family's care throughout the day. Add Kaizen to your iPhone Home Screen to see the information that matters most without first finding and opening the app.",
        bullets: [
          "Check your latest available Health Score in a glanceable format.",
          "See personalized signals and insights from Kai.",
          "Keep an eye on favorite members of your Care Circle.",
          "Review your next upcoming event and active medication count.",
          "Jump directly to the Kaizen features you use most.",
        ],
      },
      {
        heading: "Choose the view that fits your day",
        body: "The Kaizen Health widget is available in three sizes. Each layout is designed for a different balance of space, detail, and quick access, and you can add more than one to your Home Screen.",
        bullets: [
          "Small — keeps your latest Health Score front and center. Tap the widget to open Kai chat.",
          "Medium — combines your Health Score with Kai's insight and quick shortcuts to Home, Documents, and AI chat.",
          "Large — brings together your Health Score, Kai's insight, up to six favorite Care Circle members, your next upcoming event, and your active medication count.",
        ],
      },
      {
        heading: "How to add a Kaizen Health widget",
        body: "After updating Kaizen Health to v1.15.0, open the app and sign in at least once so your latest information can be prepared for the widget. Then add it using the standard iPhone Home Screen controls.",
        media: {
          src: "/images/updates/1-15-1-home-screen-widget-demo.gif",
          alt: "Animated demonstration of adding a Kaizen Health widget to an iPhone Home Screen.",
          width: 1080,
          height: 1920,
          caption:
            "Follow along to add Kaizen Health from the iPhone widget gallery.",
        },
        bullets: [
          "1. Touch and hold an empty area of your Home Screen until the apps begin to jiggle.",
          '2. Tap the Add (+) button, or choose "Edit" and then "Add Widget," depending on your iOS version.',
          "3. Search for and select Kaizen Health in the widget gallery.",
          "4. Swipe to preview the small, medium, and large layouts.",
          '5. Tap "Add Widget," place it where you want it, and tap "Done."',
        ],
      },
      {
        heading: "Designed to take you to the right place",
        body: "The widgets are more than a read-only snapshot. Tappable areas open the corresponding part of Kaizen Health so you can move from a quick glance to the full context with less navigation.",
        bullets: [
          "Open your Health Profile from your score or Kai insight.",
          "Open a favorite Care Circle member's Health Profile by tapping their score.",
          "Open an upcoming event directly when event details are available.",
          "Use the medium widget shortcuts to open Home, Documents, or Kai chat.",
          "Tap an empty Care Circle position to return to Home and manage the people you follow most closely.",
        ],
      },
      {
        heading: "Keeping widget information current",
        body: "Your widget displays a recent snapshot from Kaizen Health. The app asks iOS to refresh that snapshot when updated health information is available, when you return to the app, and during supported background activity. Because iOS ultimately schedules widget updates, a change may not appear instantly.",
        bullets: [
          "Open Kaizen Health if a widget has not populated after you first add it.",
          "Make sure you are signed in and connected to the internet when you want to retrieve newer information.",
          "Your Care Circle display follows your favorite members in Kaizen Health and shows up to the first six.",
          "Upcoming events automatically roll forward as their scheduled times pass.",
          "If one source cannot refresh, the widget keeps the last available snapshot instead of clearing otherwise useful information.",
        ],
      },
      {
        heading: "A note about privacy",
        body: "Home Screen widgets are intentionally glanceable, which means their content can be seen by anyone who can view your unlocked Home Screen. Choose the widget size and placement that feel right for you, especially if you share your device or regularly show your Home Screen to others.",
        bullets: [
          "Only add a health widget when you are comfortable displaying its information on your Home Screen.",
          "Signing out of Kaizen Health clears the health snapshot shared with the widget.",
          "The same Kaizen account permissions and Care Circle access rules continue to determine what information is available.",
        ],
      },
      {
        heading: "Smarter AI infrastructure",
        body: "This release also updates the GPT models behind Kai to the latest available versions. The upgrade is delivered on the backend, so there is nothing extra to configure after updating or signing in.",
        bullets: [
          "Updated GPT model support for Kai's AI-powered experiences.",
          "Reliability fixes for AI responses and supporting services.",
          "Additional bug fixes across the backend.",
        ],
      },
      {
        heading: "Additional improvements",
        body: "Alongside widgets and the AI updates, v1.15.0 includes a broader round of polish to make Kaizen Health faster, steadier, and more dependable in everyday use.",
        bullets: [
          "Performance enhancements across affected app experiences.",
          "Stability improvements that reduce interruptions and unexpected behavior.",
          "Minor bug fixes and interface polish.",
        ],
      },
      {
        heading: "Availability",
        body: "Home Screen widgets are available on iPhone with Kaizen Health v1.15.0. Update the app from the App Store, open it once, and follow the steps above to add your preferred layout. Users on other supported platforms still receive the performance, stability, AI, and bug-fix improvements included in this release.",
      },
      stayConnectedSection(
        "Tell us which widget size you use most and what health information you would like to see at a glance next.",
      ),
    ],
    resources: defaultResources,
  },
  {
    slug: "1-14-4-memory-improvements",
    version: "1.14.4",
    title: "Smarter Kai and a Clearer Memory Experience",
    summary:
      "Claude Sonnet 5 brings stronger reasoning to Kai, while improved extraction, timestamps, and longer histories make saved memories easier to understand and manage.",
    publishedAt: "2026-07-07",
    status: "general-availability",
    audience: "everyone",
    tags: ["AI insights", "Memory", "Performance", "Safety"],
    highlights: [
      {
        title: "Claude Sonnet 5",
        description:
          "Kai now uses a more capable model with stronger reasoning, planning, and follow-through for detailed health questions.",
        impact: "improved",
      },
      {
        title: "Improved memory extraction",
        description:
          "Kai can identify and save relevant health information more accurately from conversations and supported health records.",
        impact: "improved",
      },
      {
        title: "Better memory readability",
        description:
          "Saved memories are grouped and displayed more clearly, making important details easier to review.",
        impact: "improved",
      },
      {
        title: "Memory timestamps",
        description:
          "Saved memories now include dates so you can see when information was added.",
        impact: "new",
      },
      {
        title: "View More",
        description:
          "Users with larger memory histories can load and review more of their saved information.",
        impact: "new",
      },
    ],
    sections: [
      {
        heading: "Release details",
        body: "Kaizen Health v1.14.4 upgrades the model behind Kai and improves how saved memories are extracted and presented, providing clearer and more capable support.",
        bullets: [
          "Claude Sonnet 5 brings stronger reasoning and more consistent follow-through to conversations with Kai.",
          "More accurate extraction of relevant health information from conversations and supported uploaded records.",
          "Clearer grouping and display of saved memories for easier review.",
          "Visible timestamps show when information was saved.",
          'A new "View More" option makes longer memory histories accessible beyond the latest results.',
        ],
      },
      {
        heading: "A more capable model behind Kai",
        body: "We've upgraded Kai to Claude Sonnet 5, Anthropic's latest Sonnet model. This server-side update is available automatically and does not require an app update.",
        bullets: [
          "More consistent instruction-following for questions with several details or steps.",
          "Stronger synthesis across conversations, memories, and health records you choose to share.",
          "Improved planning and tool use for requests that require Kai to gather context before answering.",
          "Kaizen Health's existing privacy, permission, and safety controls continue to apply to every conversation.",
        ],
      },
      {
        heading: "Polish and reliability",
        body: "This release also includes under-the-hood work that makes everyday use of Kaizen Health smoother and more dependable.",
        bullets: [
          "Bug fixes across affected app experiences.",
          "Performance improvements for better responsiveness and efficiency.",
          "Stability enhancements that reduce interruptions and unexpected behavior.",
        ],
      },
      {
        heading: "Your memory controls",
        body: "You remain in control of what Kai remembers. Review or remove saved memories from your profile settings whenever information changes or no longer applies.",
        bullets: [
          "Review saved information and when it was added.",
          "Remove individual memories that are outdated or incorrect.",
          "Disable memory referencing from chat settings when you do not want saved information used in a conversation.",
        ],
      },
      stayConnectedSection(
        "Tell us how memory can make Kai more helpful while staying clear, accurate, and easy to control.",
      ),
    ],
    resources: [
      {
        label: "Claude Sonnet 5 announcement",
        url: "https://www.anthropic.com/news/claude-sonnet-5",
      },
      ...defaultResources,
    ],
  },
  {
    slug: "1-14-3-signup-interface-reliability",
    version: "1.14.3",
    title: "Smoother Signup and Group Experience",
    summary:
      "Account creation is more reliable, interface states are clearer, and group descriptions are easier to read.",
    publishedAt: "2026-06-23",
    status: "general-availability",
    audience: "everyone",
    tags: ["Accounts", "Mobile", "Reliability"],
    highlights: [
      {
        title: "Reliable profile creation",
        description:
          "New signups now finish only after the matching Kaizen profile is ready, preventing incomplete account states.",
        impact: "fixed",
      },
      {
        title: "Clearer interface states",
        description:
          "Corrected icon state handling so unavailable actions are represented consistently.",
        impact: "fixed",
      },
      {
        title: "Cleaner group descriptions",
        description:
          "Adjusted group description spacing to make shared-care information easier to scan.",
        impact: "improved",
      },
    ],
    sections: [
      {
        heading: "Release details",
        body: "This reliability release closes a handful of small but important gaps in signup and shared-group screens.",
        bullets: [
          "Prevents authentication from completing without a corresponding user profile.",
          "Corrects unavailable icon states across affected screens.",
          "Refines group description layout and spacing.",
        ],
      },
      stayConnectedSection(
        "If anything feels unclear while creating an account or joining a family group, let us know.",
      ),
    ],
    resources: defaultResources,
  },
  {
    slug: "1-14-2-audio-loading-improvements",
    version: "1.14.2",
    title: "Better Audio Uploads and Faster-Feeling Screens",
    summary:
      "Improved audio transcription, helpful loading placeholders, and steadier document and chat views make everyday tasks feel smoother.",
    publishedAt: "2026-06-15",
    status: "general-availability",
    audience: "everyone",
    tags: ["AI insights", "Documents", "Performance"],
    highlights: [
      {
        title: "Improved audio transcription",
        description:
          "Audio uploads provide clearer progress and success feedback while transcription is processed.",
        impact: "improved",
      },
      {
        title: "Skeleton loading states",
        description:
          "Primary screens now show structured placeholders while content loads instead of appearing empty.",
        impact: "new",
      },
      {
        title: "Stable document views",
        description:
          "Returning to a document no longer triggers an unnecessary reload, helping you pick up where you left off.",
        impact: "improved",
      },
      {
        title: "Readable code blocks",
        description:
          "Resolved a display issue that could hide formatted code blocks in Kai conversations.",
        impact: "fixed",
      },
    ],
    sections: [
      {
        heading: "Release details",
        body: "This update focuses on feedback and continuity: clearer progress during audio work, useful placeholders during loading, and fewer interruptions when moving between documents and Kai.",
        bullets: [
          "Improved the audio transcription flow and completion notification.",
          "Added loading placeholders to the main entry screens.",
          "Preserved loaded document state when navigating back from a detail view.",
          "Restored code-block visibility in Kai chat.",
        ],
      },
      stayConnectedSection(
        "Tell us where the app still feels slow or where clearer progress feedback would help.",
      ),
    ],
    resources: defaultResources,
  },
  {
    slug: "1-14-1-forms-navigation-polish",
    version: "1.14.1",
    title: "Medication Forms and Navigation Polish",
    summary:
      "Small layout and navigation refinements make medication entry and Health Profile tabs more predictable.",
    publishedAt: "2026-06-04",
    status: "general-availability",
    audience: "everyone",
    tags: ["Medication management", "Mobile", "Usability"],
    highlights: [
      {
        title: "Cleaner medication forms",
        description:
          "Updated text sizing and spacing make medication details easier to enter and review.",
        impact: "improved",
      },
      {
        title: "Predictable tab navigation",
        description:
          "Health Profile tabs now change through their visible controls, reducing accidental switches while scrolling.",
        impact: "improved",
      },
    ],
    sections: [
      {
        heading: "Release details",
        body: "A focused polish release addressing form readability and unintended swipe navigation in Health Profiles.",
        bullets: [
          "Refined medication form typography and padding.",
          "Disabled swipe-to-change behavior in the affected top-tab layout.",
        ],
      },
      stayConnectedSection(),
    ],
    resources: defaultResources,
  },
  {
    slug: "1-14-0-document-tags",
    version: "1.14.0",
    title: "Organize Health Records with Document Tags",
    summary:
      "New tags make records easier to categorize, filter, and connect to the right family member while keeping Kai's memory context cleaner.",
    publishedAt: "2026-05-22",
    status: "general-availability",
    audience: "everyone",
    tags: ["Documents", "AI insights", "Privacy"],
    highlights: [
      {
        title: "Document tagging",
        description:
          "Add and review tags across files, notes, medications, and events to keep growing health histories organized.",
        impact: "new",
      },
      {
        title: "Faster record filtering",
        description:
          "Filter the Documents screen by useful categories and family-member context.",
        impact: "new",
      },
      {
        title: "Safer memory extraction",
        description:
          "Documents assigned to a shared member are kept out of the current profile's memory extraction flow.",
        impact: "improved",
      },
      {
        title: "Chat and search polish",
        description:
          "Improved chat input alignment, search responsiveness, typography, and secure shared-file handling.",
        impact: "improved",
      },
    ],
    sections: [
      {
        heading: "Release details",
        body: "Document tags add structure without adding busywork. Apply them as you create or review a record, then use the same labels to narrow a long document list quickly.",
        bullets: [
          "Tag files, notes, medications, and events during creation or from their detail screens.",
          "Use document filters to find records by category and associated family member.",
          "Keep memory extraction scoped to the appropriate profile when a document belongs to someone else.",
        ],
      },
      {
        heading: "Why accurate organization matters",
        body: "A well-organized record library is easier for families to navigate and gives Kai cleaner context when you explicitly choose to use a document with AI features.",
        bullets: [
          "Find the right record without relying on file names alone.",
          "Reduce the chance of mixing context between family-member profiles.",
          "Review and adjust tags as health information changes.",
        ],
      },
      stayConnectedSection(
        "Tell us which additional document tags or filters would save your family the most time.",
      ),
    ],
    resources: defaultResources,
  },
  {
    slug: "1-13-2-health-score-timeline-export",
    version: "1.13.2",
    title: "A Rebuilt Health Score and Shareable Timeline",
    summary:
      "A redesigned Health Score offers clearer signals and explanations, while timeline PDF export makes it easier to prepare and share a health history.",
    publishedAt: "2026-04-29",
    status: "general-availability",
    audience: "everyone",
    tags: ["Health Score", "Documents", "Insights"],
    highlights: [
      {
        title: "Rebuilt Health Score",
        description:
          "Updated scoring and signal views provide a clearer picture across available activity, sleep, and health data.",
        impact: "improved",
      },
      {
        title: "Timeline PDF export",
        description:
          "Export Health Profile activity into a portable PDF for a time range you choose.",
        impact: "new",
      },
      {
        title: "More reliable health data",
        description:
          "Improved sleep refreshes and Android metric aggregation reduce stale or misleading values.",
        impact: "fixed",
      },
      {
        title: "Interface and security updates",
        description:
          "Framework, dependency, typography, and document-form updates improve stability and readability.",
        impact: "improved",
      },
    ],
    sections: [
      {
        heading: "Release details",
        body: "This release rebuilds the Health Score experience and adds a practical way to take your timeline outside the app when preparing for a visit or coordinating care.",
        bullets: [
          "Reworked Health Score calculations and contributor displays.",
          "Added richer Health Signals analysis where supported by connected device data.",
          "Added PDF timeline export from the Activity tab with selectable date ranges.",
          "Improved sleep-data freshness and Android cumulative-metric handling.",
        ],
      },
      {
        heading: "A score is a signal, not a diagnosis",
        body: "Health Score summarizes available information to help you notice patterns. It is not a clinical assessment and should not replace advice from a qualified healthcare professional.",
        bullets: [
          "Review the contributing signals instead of relying on one number alone.",
          "Use exported timelines to support—not replace—conversations with your care team.",
          "Availability and completeness depend on the data your device and connected services provide.",
        ],
      },
      stayConnectedSection(
        "Tell us which Health Score explanations and timeline formats would be most useful at your next appointment.",
      ),
    ],
    resources: defaultResources,
  },
  {
    slug: "1-12-8-smarter-kai-document-capture",
    version: "1.12.8",
    title: "Smarter Kai and Faster Document Capture",
    summary:
      "Deeper reasoning for premium users, optional document-to-memory context, and improved sharing flows make Kai and health records work better together.",
    publishedAt: "2026-03-17",
    status: "general-availability",
    audience: "everyone",
    tags: ["AI insights", "Documents", "Mobile"],
    highlights: [
      {
        title: "Deeper reasoning for premium users",
        description:
          "Kai can use enhanced reasoning for complex questions while providing clearer progress during longer responses.",
        impact: "new",
      },
      {
        title: "Document context for memory",
        description:
          "Eligible documents can contribute relevant context to Kai Memory when you choose to use AI features.",
        impact: "new",
      },
      {
        title: "Share directly into Kaizen",
        description:
          "Files shared from another app now open the Create Document flow for quicker review and organization.",
        impact: "improved",
      },
      {
        title: "Shared-record reliability",
        description:
          "Improved shared-file review, document notification navigation, chat sources, and cold-start handling.",
        impact: "fixed",
      },
    ],
    sections: [
      {
        heading: "Release details",
        body: "This update connects document capture, Kai Memory, and premium reasoning more naturally while strengthening the flows used to receive and review shared records.",
        bullets: [
          "Added enhanced reasoning support for premium Kai conversations.",
          "Added document memory extraction for eligible records and profiles.",
          "Redirected incoming shared files into Create Document for review before saving.",
          "Improved image and PDF review when receiving a shared record.",
        ],
      },
      {
        heading: "You stay in control of context",
        body: "Documents and memories can contain sensitive health information. Review the selected profile, sharing choices, and AI options before saving or using a record as context.",
        bullets: [
          "Confirm the correct family member before saving an incoming file.",
          "Review Kai's sources when they are available in a response.",
          "Manage remembered information from your profile settings.",
        ],
      },
      stayConnectedSection(
        "Tell us where document capture or Kai's reasoning could be clearer in your workflow.",
      ),
    ],
    resources: defaultResources,
  },
  {
    slug: "1-12-4-subscription-reliability",
    version: "1.12.4",
    title: "More Reliable Subscription and Health Sync Flows",
    summary:
      "Subscription fixes, clearer plan choices, and updated health-data foundations make upgrades and everyday use more dependable.",
    publishedAt: "2026-02-10",
    status: "general-availability",
    audience: "everyone",
    tags: ["Subscriptions", "Health data", "Reliability"],
    highlights: [
      {
        title: "Subscription purchase fixes",
        description:
          "Resolved errors that could interrupt payment and premium activation flows.",
        impact: "fixed",
      },
      {
        title: "Updated plan presentation",
        description:
          "Refreshed premium pricing and plan choices in the upgrade experience.",
        impact: "improved",
      },
      {
        title: "Health data compatibility",
        description:
          "Updated the Apple Health integration foundation for ongoing compatibility and reliability.",
        impact: "improved",
      },
      {
        title: "Kai reconnection stability",
        description:
          "Fixed an invalid streaming session issue after returning to the app from an inactive state.",
        impact: "fixed",
      },
    ],
    sections: [
      {
        heading: "Release details",
        body: "A reliability-focused release for the systems behind premium access, Apple Health connectivity, and live Kai responses.",
        bullets: [
          "Improved error handling during subscription purchases and premium activation.",
          "Updated pricing shown in the premium modal.",
          "Upgraded the Apple Health integration package.",
          "Restored Kai streaming correctly after the app resumes from inactivity.",
        ],
      },
      stayConnectedSection(
        "Contact support if a purchase, restore, or connected-health flow does not behave as expected.",
      ),
    ],
    resources: defaultResources,
  },
  {
    slug: "1-12-2-memory-management",
    version: "1.12.2",
    title: "Personal Memory Management",
    summary:
      "Take full control of your memories with new management tools, smarter confidence filtering, and one-tap deletion.",
    publishedAt: "2026-01-26",
    status: "general-availability",
    audience: "everyone",
    tags: ["AI insights", "Productivity"],
    highlights: [
      {
        title: "Add and manage memories",
        description:
          "Create, view, and organize personal memories directly from the app to keep Kai informed about what matters most.",
        impact: "new",
      },
      {
        title: "High-confidence filtering",
        description:
          "Improved checks ensure only reliable, high-confidence memories are stored, reducing noise and keeping context accurate.",
        impact: "improved",
      },
      {
        title: "One-tap memory deletion",
        description:
          "Clear all your memories instantly with a single button—complete control over your data, always.",
        impact: "new",
      },
      {
        title: "Performance and stability",
        description:
          "Fixed crashes affecting multiple users and improved overall app performance.",
        impact: "fixed",
      },
    ],
    sections: [
      {
        heading: "Release details",
        body: "Building on Kai Memory, this release puts you in the driver's seat. Add memories manually, trust that only high-quality context gets saved, and wipe everything clean whenever you choose.",
        bullets: [
          "Add personal memories directly through profile settings or during conversations with Kai.",
          "Smarter confidence thresholds prevent low-quality or ambiguous information from cluttering your memory bank.",
          "`Delete all memories with one tap from settings - no confirmation loops, just immediate control.`",
          "Resolved crashes reported by certain users when using large, dynamic text in the app.",
        ],
      },
      {
        heading: "Why memory control matters",
        body: "Your health context should be accurate and up to date. These tools ensure Kai only remembers what you want it to remember.",
        bullets: [
          "Outdated information can lead to irrelevant suggestions—now you can keep things current effortlessly.",
          "Privacy-first design means you decide what stays and what goes.",
          "Cleaner memory leads to sharper, more personalized responses from Kai.",
        ],
      },
      stayConnectedSection(
        "Tell us how you're using memory management and what controls you'd like to see next.",
      ),
    ],
    resources: defaultResources,
  },
  {
    slug: "1-12-1-bug-fixes-security",
    version: "1.12.1",
    title: "Minor Bug Fixes and Security Updates",
    summary:
      "Polish release addressing stability issues and tightening security across the app.",
    publishedAt: "2026-01-17",
    status: "general-availability",
    audience: "everyone",
    tags: ["Security", "Reliability"],
    highlights: [
      {
        title: "Security updates",
        description:
          "Patched vulnerabilities and refreshed dependencies to keep accounts protected.",
        impact: "improved",
      },
      {
        title: "Bug fixes",
        description:
          "Resolved crashes and minor bug fixes that user's reported especially around the 'Talk to Kai' feature.",
        impact: "fixed",
      },
    ],
    sections: [
      {
        heading: "Release details",
        body: "This maintenance release keeps Kaizen running smoothly and securely after the recent memory launch.",
        bullets: [
          "Applied security patches and updated libraries to latest safe versions.",
          "Fixed minor crashes in chat and documents navigation flows.",
          "Polished UI spacing and copy in recent settings screens.",
        ],
      },
      stayConnectedSection(),
    ],
    resources: defaultResources,
  },
  {
    slug: "1-12-0-kai-memory",
    version: "1.12.0",
    title: "Kai Memory Remembers What Matters",
    summary:
      "Memory keeps Kai aware of the details you share, so follow-ups feel instant and personal across every profile.",
    publishedAt: "2026-01-12",
    status: "general-availability",
    audience: "everyone",
    tags: ["AI insights", "Productivity"],
    highlights: [
      {
        title: "Kai Memory",
        description:
          "Teach Kai important facts once - medications, providers, preferences and it will recall them automatically in future chats.",
        impact: "new",
      },
      {
        title: "Memory controls",
        description:
          "View, add or clear remembered details per profile to keep information fresh and accurate.",
        impact: "new",
      },
    ],
    sections: [
      {
        heading: "Release details",
        body: "Memory turns Kai into a more consistent helper by saving the health context you approve. It works across chats and devices, respecting the same access controls you already use.",
        bullets: [
          "Ask Kai to remember key facts like allergies, baseline vitals, specialists, and upcoming procedures.",
          "Memories stay scoped to each family member and follow existing sharing permissions.",
          "Manage memories from profile settings or directly in chat when you need to update or clear them.",
        ],
      },
      {
        heading: "How to use memory",
        body: "Start by telling Kai what to remember, then rely on it to fill in details during future questions and tasks.",
        bullets: [
          'Say "Remember that Alex takes 5mg of lisinopril each morning" to store medication context.',
          "When asking for guidance, Kai will reference saved memories and provide links to review or edit them.",
          'Use "forget this" when something changes and Kai will stop using that memory until you update it.',
        ],
      },
      stayConnectedSection(
        "Tell us what else you want Kai to remember and how memory could better fit your care routines.",
      ),
    ],
    resources: defaultResources,
  },
  {
    slug: "1-10-0-enduring-medication-reminders",
    version: "1.10.0",
    title: "Medication Reminders That Go the Distance",
    summary:
      "Daily medication alerts now automatically replenish themselves, keeping long-term treatment plans on schedule without any extra taps.",
    publishedAt: "2025-10-15",
    status: "general-availability",
    audience: "everyone",
    tags: ["Mobile", "Medication management"],
    highlights: [
      {
        title: "Auto top-up scheduling",
        description:
          "Reminders now refresh future notifications as soon as the initial queue is exhausted, so multi-year schedules never fall silent.",
        impact: "improved",
      },
      {
        title: "Resilient reminder state",
        description:
          "Scheduling metadata is stored securely on-device, preserving future doses after app updates, reinstalls, or device restarts.",
        impact: "improved",
      },
      {
        title: "On-open health check",
        description:
          "Every time you open Kaizen Health, we verify and replenish the upcoming reminder window to catch anything that might have been missed.",
        impact: "improved",
      },
    ],
    sections: [
      {
        heading: "Release details",
        body: "This release focuses on keeping critical medication plans reliable for the entire family. The reminder engine now tracks what has been scheduled and quietly re-queues future doses, even for therapies that span years.",
        bullets: [
          "Automatic top-ups extend reminder coverage beyond the previous 60-notification window.",
          "Reminder metadata persists offline, so future alerts survive app updates or limited connectivity.",
          "Foreground health checks run whenever the app becomes active to guarantee the next dose is queued.",
        ],
      },
      {
        heading: "Why medication adherence matters",
        body: "Consistent adherence keeps chronic conditions stable and reduces the stress families feel when coordinating shared care.",
        bullets: [
          "The [World Health Organization](https://www.who.int/publications/i/item/9789241593263) reports that adherence to long-term therapies averages only 50%, driving avoidable hospitalizations and poorer outcomes.",
          "An analysis in the [Journal of the American Medical Association](https://jamanetwork.com/journals/jama/fullarticle/2678016) found that better medication adherence reduces cardiovascular events and lowers total care costs for families.",
          "The [Annals of Internal Medicine](https://www.acpjournals.org/doi/10.7326/0003-4819-157-3-201208070-00429) estimate that nonadherence adds $100–$289 billion in preventable health-care spending each year in the United States.",
        ],
      },
      stayConnectedSection(
        "Follow Kaizen Health for best practices that help families stay on top of care plans together.",
      ),
    ],
    resources: defaultResources,
  },
  {
    slug: "1-9-14-events-overview",
    version: "1.9.14",
    title: "Events Overview Lands on Home",
    summary:
      "Brand-new Events Overview surfaces upcoming appointments, color-coded categories, and shared plans right on the home screen.",
    publishedAt: "2025-09-29",
    status: "general-availability",
    audience: "everyone",
    tags: ["Mobile", "Care coordination"],
    highlights: [
      {
        title: "Events Overview dashboard",
        description:
          "See every upcoming appointment in one glance, broken out by category and timing.",
        impact: "new",
      },
      {
        title: "Shared or private events",
        description:
          "Choose whether to keep events personal or collaborate with family so everyone stays aligned.",
        impact: "improved",
      },
      {
        title: "Performance improvements",
        description:
          "General reliability and bug fixes keep the app feeling fast.",
        impact: "fixed",
      },
    ],
    sections: [
      {
        heading: "Release details",
        body: "Events Overview gives you a single place to manage what is next for your loved ones. Color-coded categories help you separate appointments, procedures, and personal reminders so nothing slips.",
        bullets: [
          "Tap any event to edit details or adjust reminders.",
          "Events added by family members appear instantly on the shared dashboard.",
          "Keep personal items private while still seeing them on your own home view.",
        ],
      },
      stayConnectedSection(
        "We love hearing how families plan together. Follow Kaizen Health for tips, updates, and sneak peeks.",
      ),
    ],
    resources: defaultResources,
  },
  {
    slug: "1-9-13-timeline-accuracy",
    version: "1.9.13",
    title: "Timeline Accuracy Improvements",
    summary:
      "Fine-tuned timeline handling, bug fixes, and performance gains deliver a smoother daily experience.",
    publishedAt: "2025-09-13",
    status: "general-availability",
    audience: "everyone",
    tags: ["Mobile", "Performance"],
    highlights: [
      {
        title: "More accurate timelines",
        description:
          "Improved data ordering keeps health updates in the right place across profiles.",
        impact: "improved",
      },
      {
        title: "Bug fixes",
        description: "Squashed minor issues reported by the community.",
        impact: "fixed",
      },
      {
        title: "Performance tuning",
        description:
          "Background clean-up work keeps navigation feeling snappy.",
        impact: "improved",
      },
    ],
    sections: [
      {
        heading: "Release details",
        body: "This update focuses on reliability. Timeline rendering now handles quick updates and edits without pagination hiccups, and general housekeeping keeps your device responsive.",
        bullets: [
          "Timeline updates sync more consistently across devices.",
          "Memory usage has been reduced for stations with many attachments.",
          "Expect fewer retries when saving quick notes on poor connections.",
        ],
      },
      stayConnectedSection(
        "Keep the ideas coming. Reach out or follow along for more behind-the-scenes improvements.",
      ),
    ],
    resources: defaultResources,
  },
  {
    slug: "1-9-12-health-score-refresh",
    version: "1.9.12",
    title: "Health Scores and Home Experience Refresh",
    summary:
      "Complete rework of health scoring, a redesigned home screen, and richer news to keep families informed.",
    publishedAt: "2025-08-27",
    status: "general-availability",
    audience: "everyone",
    tags: ["Insights", "Mobile experience"],
    highlights: [
      {
        title: "Rebuilt health scoring",
        description:
          "More consistent insights with updated data models and trending signals.",
        impact: "improved",
      },
      {
        title: "New home screen",
        description:
          "A reorganized landing experience prioritizes what matters each day.",
        impact: "new",
      },
      {
        title: "News section refresh",
        description:
          "Find relevant articles faster and share them directly with caregivers.",
        impact: "improved",
      },
    ],
    sections: [
      {
        heading: "Release details",
        body: "We rebuilt core experiences so you can trust the signal in your health scores and reach the right information faster. The new home screen highlights milestones, recent updates, and Kai guidance in a single glance.",
        bullets: [
          "Health scores pull in updated data sources for better consistency.",
          "Navigation cards surface the next best action for each family member.",
          "News feeds are curated per condition and make sharing one tap.",
        ],
      },
      stayConnectedSection(
        "We rebuilt these areas based on your requests. Follow along and keep the ideas coming so the next update can be even sharper.",
      ),
    ],
    resources: defaultResources,
  },
  {
    slug: "1-9-11-maintenance-tune-up",
    version: "1.9.11",
    title: "Maintenance Tune-Up",
    summary:
      "A quick polish that tackles minor bugs and boosts performance for every profile.",
    publishedAt: "2025-08-19",
    status: "general-availability",
    audience: "everyone",
    tags: ["Performance", "Stability"],
    highlights: [
      {
        title: "Bug fixes",
        description: "Resolved a handful of issues surfaced by the community.",
        impact: "fixed",
      },
      {
        title: "Performance cleanup",
        description:
          "UI interactions reload faster thanks to memory and caching improvements.",
        impact: "improved",
      },
    ],
    sections: [
      {
        heading: "Release details",
        body: "No headline features this round—just the sort of cleanup work that keeps Kaizen Health dependable day after day.",
        bullets: [
          "Fewer stalls when switching between family members.",
          "Reduced app size on disk for devices with limited storage.",
        ],
      },
      stayConnectedSection(
        "Your bug reports help us prioritize these smaller quality updates. Stay connected and keep sharing what you see.",
      ),
    ],
    resources: defaultResources,
  },
  {
    slug: "1-9-10-ui-refresh",
    version: "1.9.10",
    title: "UI Refresh and Favorites Fixes",
    summary:
      "A refreshed interface, fixes for favorite member selection, and security-hardening work throughout the app.",
    publishedAt: "2025-08-14",
    status: "general-availability",
    audience: "everyone",
    tags: ["Mobile", "Security"],
    highlights: [
      {
        title: "Updated UI visuals",
        description:
          "Sharper layouts and improved spacing make it easier to navigate daily tasks.",
        impact: "improved",
      },
      {
        title: "Favorite member repair",
        description:
          "Favorite selections now persist reliably across sessions and devices.",
        impact: "fixed",
      },
      {
        title: "Security polish",
        description:
          "Executed a new round of security hardening and performance tuning.",
        impact: "improved",
      },
    ],
    sections: [
      {
        heading: "Release details",
        body: "The UI refresh introduces clearer typography, consistent iconography, and accessibility wins. Favorites now sync without the unexpected resets some caregivers were seeing.",
        bullets: [
          "Favorites update instantly across shared devices.",
          "Security improvements target encrypted storage and authentication flows.",
        ],
      },
      stayConnectedSection(
        "Have ideas for the refreshed experience? Stay connected with the team and share your feedback any time.",
      ),
    ],
    resources: defaultResources,
  },
  {
    slug: "1-9-9-document-upload-rebuild",
    version: "1.9.9",
    title: "Rebuilt Document Upload Experience",
    summary:
      "Document upload is faster, clearer, and optimized for adding health records in moments.",
    publishedAt: "2025-08-08",
    status: "general-availability",
    audience: "everyone",
    tags: ["Documents", "Mobile"],
    highlights: [
      {
        title: "New upload flow",
        description:
          "Streamlined steps make it easier to capture and categorize health documents.",
        impact: "new",
      },
      {
        title: "Quicker processing",
        description:
          "Uploads process in the background so you can move on to the next task immediately.",
        impact: "improved",
      },
      {
        title: "Reliability fixes",
        description:
          "Resolved errors that occasionally interrupted scanning or saving.",
        impact: "fixed",
      },
    ],
    sections: [
      {
        heading: "Release details",
        body: "We rethought the entire document workflow, from selecting files to confirming the attachment. Families can now add multiple documents in a session without losing context.",
        bullets: [
          "Drag-and-drop and camera uploads share the same streamlined flow.",
          "Suggested tags appear based on previous uploads.",
        ],
      },
      stayConnectedSection(
        "Tell us how the new upload workflow fits your routine and what would make it even better.",
      ),
    ],
    resources: defaultResources,
  },
  {
    slug: "1-9-8-maintenance-update",
    version: "1.9.8",
    title: "Stability Improvements",
    summary:
      "Focused on bug fixes and performance tuning to keep Kaizen Health reliable.",
    publishedAt: "2025-07-28",
    status: "general-availability",
    audience: "everyone",
    tags: ["Performance", "Stability"],
    highlights: [
      {
        title: "Bug fixes",
        description:
          "Addressed issues surfaced by the community over the last sprint.",
        impact: "fixed",
      },
      {
        title: "Performance boost",
        description:
          "App navigation and sync cycles complete faster across all profiles.",
        impact: "improved",
      },
    ],
    sections: [
      {
        heading: "Release details",
        body: "Sometimes the best update is the one that quietly speeds things up. This release zeroed in on crash reports and animation smoothness.",
        bullets: [
          "Reduced lag when opening large health record collections.",
          "Lowered network retries for medication reminders.",
        ],
      },
      stayConnectedSection(
        "Notice something we should tune next? Stay connected and send feedback as you explore.",
      ),
    ],
    resources: defaultResources,
  },
  {
    slug: "1-9-7-bug-fixes",
    version: "1.9.7",
    title: "Bug Fixes and Issue Resolution",
    summary:
      "Minor fixes aimed at the specific issues reported by our community.",
    publishedAt: "2025-07-22",
    status: "general-availability",
    audience: "everyone",
    tags: ["Support", "Stability"],
    highlights: [
      {
        title: "Issue-specific fixes",
        description:
          "Resolved several customer-reported bugs affecting reminders and attachments.",
        impact: "fixed",
      },
      {
        title: "Stability improvements",
        description: "Additional guardrails improve overall reliability.",
        impact: "improved",
      },
    ],
    sections: [
      {
        heading: "Release details",
        body: "We turned around quick fixes for the community, cleaning up the most common chat and attachment errors reported last week.",
        bullets: [
          "Improved validation prevents duplicate reminder notifications.",
          "Attachment previews render more consistently on older devices.",
        ],
      },
      stayConnectedSection(
        "Your detailed bug reports make these fixes possible. Stay connected with us and keep them coming.",
      ),
    ],
    resources: defaultResources,
  },
  {
    slug: "1-9-6-security-improvements",
    version: "1.9.6",
    title: "Security and Reliability Boost",
    summary:
      "Behind-the-scenes upgrades focus on security, performance, and stability for every family.",
    publishedAt: "2025-07-16",
    status: "general-availability",
    audience: "admins",
    tags: ["Security", "Performance"],
    highlights: [
      {
        title: "Security enhancements",
        description:
          "Strengthened protections around data in transit and at rest.",
        impact: "improved",
      },
      {
        title: "Bug fixes",
        description:
          "Resolved minor issues surfaced through monitoring and customer reports.",
        impact: "fixed",
      },
      {
        title: "Performance tuning",
        description: "Faster load times across messaging and records.",
        impact: "improved",
      },
    ],
    sections: [
      {
        heading: "Release details",
        body: "Keeping your family data safe is always the priority. This release includes updated encryption libraries, stricter session management, and the usual round of performance tuning.",
        bullets: [
          "Enhanced monitoring ensures faster detection of unusual activity.",
          "Optimized sync jobs reduce wait times on slow networks.",
        ],
      },
      stayConnectedSection(
        "Security is a team sport. Stay connected with us and share anything you notice.",
      ),
    ],
    resources: defaultResources,
  },
  {
    slug: "1-9-5-kai-document-chat",
    version: "1.9.5",
    title: "Kai Learns From Your Documents",
    summary:
      "Attach documents directly into Kai chat so your assistant can read, remember, and respond with more context.",
    publishedAt: "2025-07-01",
    status: "general-availability",
    audience: "everyone",
    tags: ["AI insights", "Documents"],
    highlights: [
      {
        title: "Document-powered Kai",
        description:
          "Upload lab reports or prescriptions in chat and Kai will reference them in the conversation.",
        impact: "new",
      },
      {
        title: "Faster assistance",
        description:
          "Kai recalls the latest document context so you can continue the conversation without repeating yourself.",
        impact: "improved",
      },
      {
        title: "Bug fixes",
        description:
          "Polish across chat and attachments keeps the experience reliable.",
        impact: "fixed",
      },
    ],
    sections: [
      {
        heading: "Release details",
        body: "Bring Kai the context it needs. Drop in up to five documents and discuss results, plans, or next steps in a single thread.",
        bullets: [
          "Documents are stored securely and follow existing access controls.",
          "Kai highlights key findings so you can copy them into care plans.",
        ],
      },
      stayConnectedSection(
        "We are excited to hear how you use this capability and what to train next.",
      ),
    ],
    resources: defaultResources,
  },
  {
    slug: "1-9-4-security-polish",
    version: "1.9.4",
    title: "Security and Reliability Polish",
    summary:
      "A standards-driven cleanup with bug fixes, performance improvements, and tightened security.",
    publishedAt: "2025-06-21",
    status: "general-availability",
    audience: "admins",
    tags: ["Security", "Performance"],
    highlights: [
      {
        title: "Bug fixes",
        description: "Addressed the issues that held back 1.9.3 from shipping.",
        impact: "fixed",
      },
      {
        title: "Security updates",
        description:
          "Applied new security controls across the stack to keep data safe.",
        impact: "improved",
      },
      {
        title: "Performance improvements",
        description: "General tuning for smoother daily use.",
        impact: "improved",
      },
    ],
    sections: [
      {
        heading: "Release details",
        body: "We took the feedback from 1.9.3 and ensured every fix met our reliability standards before reissuing the release as 1.9.4.",
        bullets: [
          "Security scans and audits now cover more internal services.",
          "UI transitions feel smoother thanks to caching fixes.",
        ],
      },
      stayConnectedSection(
        "We paused 1.9.3 to get things right. Follow along for transparency on every update.",
      ),
    ],
    resources: defaultResources,
  },
  {
    slug: "1-9-2-attachments-fix",
    version: "1.9.2",
    title: "Attachment Access Fixes",
    summary:
      "Targeted fixes for attachment viewing paired with faster Kai response times.",
    publishedAt: "2025-05-30",
    status: "general-availability",
    audience: "everyone",
    tags: ["Documents", "AI insights"],
    highlights: [
      {
        title: "Attachment visibility",
        description:
          "Resolved the issue preventing some families from viewing record attachments.",
        impact: "fixed",
      },
      {
        title: "Kai speedups",
        description:
          "Conversations feel quicker with reduced response latency.",
        impact: "improved",
      },
      {
        title: "Reliability updates",
        description: "General improvements keep the app stable day to day.",
        impact: "improved",
      },
    ],
    sections: [
      {
        heading: "Release details",
        body: "Attachments are one of the most critical parts of your health record. We prioritized a fix for the small set of families that lost access and tightened monitoring so it does not recur.",
        bullets: [
          "Kai processes follow-up questions faster after each response.",
          "Attachment previews load with clearer error messaging if a file needs re-uploading.",
        ],
      },
      stayConnectedSection(
        "If anything still looks off, stay connected with us and share the details so we can dig in.",
      ),
    ],
    resources: defaultResources,
  },
  {
    slug: "1-9-1-kai-tune-up",
    version: "1.9.1",
    title: "Smarter Kai and Quality Fixes",
    summary:
      "Better Kai conversations, faster performance, and refinements based on your feedback.",
    publishedAt: "2025-05-21",
    status: "general-availability",
    audience: "everyone",
    tags: ["AI insights", "Performance"],
    highlights: [
      {
        title: "Improved Kai responses",
        description:
          "Kai provides clearer, more conversational answers to your health questions.",
        impact: "improved",
      },
      {
        title: "User-requested tweaks",
        description:
          "Incorporated the latest customer feedback into everyday flows.",
        impact: "improved",
      },
      {
        title: "Bug fixes",
        description: "Behind-the-scenes improvements boost reliability.",
        impact: "fixed",
      },
    ],
    sections: [
      {
        heading: "Release details",
        body: "Your feedback guided this release: Kai now references more historical context before answering and handles follow-up questions more gracefully.",
        bullets: [
          "Kai cites sources more consistently.",
          "Load times improve when switching between chats.",
        ],
      },
      stayConnectedSection(
        "Have more ideas for Kai? Stay connected with us so we can keep improving the experience.",
      ),
    ],
    resources: defaultResources,
  },
  {
    slug: "1-9-0-messaging-updates",
    version: "1.9.0",
    title: "Messaging and Haptics Enhancements",
    summary:
      "Chat messaging feels clearer, haptic feedback is richer, and the app runs smoother overall.",
    publishedAt: "2025-05-13",
    status: "general-availability",
    audience: "everyone",
    tags: ["Mobile experience", "Messaging"],
    highlights: [
      {
        title: "Improved chat messaging",
        description:
          "Optimized messaging delivers better clarity, grouping, and reliability.",
        impact: "improved",
      },
      {
        title: "New haptic feedback",
        description:
          "Haptics guide you through key interactions for a more responsive feel.",
        impact: "new",
      },
      {
        title: "Performance improvements",
        description:
          "Under-the-hood tuning keeps navigation and sync running smoothly.",
        impact: "improved",
      },
    ],
    sections: [
      {
        heading: "Release details",
        body: "Messaging is core to keeping families aligned. This release refines message grouping and delivery states while introducing subtle haptic cues to acknowledge actions.",
        bullets: [
          "New haptics highlight message sends, saves, and important alerts.",
          "Chat history loads faster when returning to long-running conversations.",
        ],
      },
      stayConnectedSection(
        "Every tap matters. Stay connected with us for ongoing updates and let us know what you want to see next.",
      ),
    ],
    resources: defaultResources,
  },
  {
    slug: "1-8-6-multi-attachments",
    version: "1.8.6",
    title: "Multiple Attachments and Smarter Kai",
    summary:
      "Attach multiple documents to a single record and bring richer context into Kai conversations.",
    publishedAt: "2025-05-08",
    status: "general-availability",
    audience: "everyone",
    tags: ["Documents", "AI insights"],
    highlights: [
      {
        title: "Multiple attachments per record",
        description:
          "Keep lab reports, imaging, and instructions together in one place.",
        impact: "new",
      },
      {
        title: "Kai handles more context",
        description:
          "Attach up to five documents when chatting to get more precise guidance.",
        impact: "improved",
      },
      {
        title: "Performance boosts",
        description: "General bug fixes keep Kaizen Health running smoothly.",
        impact: "fixed",
      },
    ],
    sections: [
      {
        heading: "Release details",
        body: "Managing complex health journeys often takes more than one file. Now you can keep related documents bundled together and discuss them directly with Kai.",
        bullets: [
          "Drag-and-drop up to five files onto a single record.",
          "Kai cites the documents it referenced when responding.",
        ],
      },
      stayConnectedSection(
        "Let us know how multiple attachments and smarter Kai support your workflows—your feedback steers our roadmap.",
      ),
    ],
    resources: defaultResources,
  },
  {
    slug: "1-8-5-insurance-profiles",
    version: "1.8.5",
    title: "Insurance Profiles in Settings",
    summary:
      "Securely add and manage insurance information in your profile for quicker access at clinics and pharmacies.",
    publishedAt: "2025-04-23",
    status: "general-availability",
    audience: "everyone",
    tags: ["Profiles", "Documents"],
    highlights: [
      {
        title: "Insurance details storage",
        description:
          "Keep coverage info handy and share it when needed without digging through emails.",
        impact: "new",
      },
      {
        title: "Performance improvements",
        description:
          "Background enhancements ensure a smooth and reliable experience.",
        impact: "improved",
      },
      {
        title: "Bug fixes",
        description:
          "Resolved minor issues across profile management and uploads.",
        impact: "fixed",
      },
    ],
    sections: [
      {
        heading: "Release details",
        body: "Add insurance cards to your profile, ready to share when clinics request them. We are also preparing Add to Wallet support for quick access during visits.",
        bullets: [
          "Upload front and back images of each card.",
          "Manage family coverage details from a single settings hub.",
        ],
      },
      stayConnectedSection(
        "Share how insurance storage helps your family and what you would like to see next.",
      ),
    ],
    resources: defaultResources,
  },
  {
    slug: "1-8-4-bug-fix",
    version: "1.8.4",
    title: "Bug Fixes and Performance",
    summary:
      "A round of bug fixes and performance improvements informed by your feedback.",
    publishedAt: "2025-04-18",
    status: "general-availability",
    audience: "everyone",
    tags: ["Performance", "Stability"],
    highlights: [
      {
        title: "Bug fixes",
        description: "Resolved the top-reported issues from the community.",
        impact: "fixed",
      },
      {
        title: "Performance improvements",
        description: "App interactions feel smoother across devices.",
        impact: "improved",
      },
    ],
    sections: [
      {
        heading: "Release details",
        body: "Staying responsive is part of building trust. This release tightens up query performance and removes glitches across timeline and document views.",
        bullets: [
          "Faster transitions when opening record details.",
          "Improved error messaging when uploads fail.",
        ],
      },
      stayConnectedSection(
        "Share ideas for future updates—we are always listening and iterating.",
      ),
    ],
    resources: defaultResources,
  },
  {
    slug: "1-8-3-maintenance",
    version: "1.8.3",
    title: "Maintenance Release",
    summary:
      "Another round of bug fixes and performance tuning to keep the app reliable.",
    publishedAt: "2025-04-16",
    status: "general-availability",
    audience: "everyone",
    tags: ["Performance", "Stability"],
    highlights: [
      {
        title: "Bug fixes",
        description:
          "Addressed smaller issues reported after the last release.",
        impact: "fixed",
      },
      {
        title: "Performance optimizations",
        description: "Improved responsiveness across core flows.",
        impact: "improved",
      },
    ],
    sections: [
      {
        heading: "Release details",
        body: "Short and sweet: more fixes, smoother scrolling, and fewer interruptions while managing family health.",
        bullets: [
          "Fixed a race condition affecting notifications.",
          "Improved rendering on smaller devices.",
        ],
      },
      stayConnectedSection(
        "We love hearing from you. Stay connected and let us know how the app feels after each release.",
      ),
    ],
    resources: defaultResources,
  },
  {
    slug: "1-8-2-maintenance",
    version: "1.8.2",
    title: "Bug Fixes and Performance Improvements",
    summary:
      "General maintenance focused on reliability based on recent feedback.",
    publishedAt: "2025-04-09",
    status: "general-availability",
    audience: "everyone",
    tags: ["Performance", "Stability"],
    highlights: [
      {
        title: "Bug fixes",
        description: "Resolved outstanding performance and stability issues.",
        impact: "fixed",
      },
      {
        title: "Performance tuning",
        description: "Optimized background services for a smoother experience.",
        impact: "improved",
      },
    ],
    sections: [
      {
        heading: "Release details",
        body: "We continue to iterate quickly, addressing the nagging issues that popped up after the recent feature launches.",
        bullets: [
          "Better memory management improves long sessions.",
          "Reduced sync retry counts on poor networks.",
        ],
      },
      stayConnectedSection(
        "Thanks for reporting the issues you find. Stay connected so we can close the loop with you.",
      ),
    ],
    resources: defaultResources,
  },
  {
    slug: "1-8-1-health-score-improvements",
    version: "1.8.1",
    title: "Health Score Improvements",
    summary:
      "Refinements to health scores plus general bug fixes keep the signal clear.",
    publishedAt: "2025-04-01",
    status: "general-availability",
    audience: "everyone",
    tags: ["Insights", "Performance"],
    highlights: [
      {
        title: "Health score updates",
        description:
          "Adjusted scoring logic for more accurate rankings across timelines.",
        impact: "improved",
      },
      {
        title: "Bug fixes",
        description: "General cleanup work for a smoother app experience.",
        impact: "fixed",
      },
    ],
    sections: [
      {
        heading: "Release details",
        body: "Based on your feedback, we tuned the health score algorithm to better account for new data points while maintaining clarity in the dashboard.",
        bullets: [
          "Scores refresh more consistently after new data imports.",
          "Improved explainer text clarifies what changed and why.",
        ],
      },
      stayConnectedSection(
        "Keep sharing how health scores perform for your family—we iterate on every insight you send.",
      ),
    ],
    resources: defaultResources,
  },
  {
    slug: "1-8-0-stability-updates",
    version: "1.8.0",
    title: "Stability and Reliability Update",
    summary:
      "Bug fixes and quality improvements make the app more reliable and secure.",
    publishedAt: "2025-03-27",
    status: "general-availability",
    audience: "everyone",
    tags: ["Security", "Stability"],
    highlights: [
      {
        title: "Bug fixes",
        description:
          "Addressed issues across authentication, messaging, and records.",
        impact: "fixed",
      },
      {
        title: "Reliability improvements",
        description:
          "Background systems keep the app stable even during peak usage.",
        impact: "improved",
      },
      {
        title: "Security updates",
        description: "Upgraded dependencies and tightened access controls.",
        impact: "improved",
      },
    ],
    sections: [
      {
        heading: "Release details",
        body: "Every few weeks we roll up the fixes and quality of life improvements needed to keep Kaizen Health dependable. This release focused on strengthening secure storage and reducing crash rates.",
        bullets: [
          "Crash rate reduced across older devices running the latest OS.",
          "Security scans run more frequently to catch issues earlier.",
        ],
      },
      stayConnectedSection(
        "Dependability is a journey. Stay connected and let us know if you spot anything we should shore up.",
      ),
    ],
    resources: defaultResources,
  },
];

export const getReleaseBySlug = (slug: string) =>
  releases.find((release) => release.slug === slug);

export const getAllTags = () =>
  Array.from(new Set(releases.flatMap((release) => release.tags))).sort();

export const getSortedReleases = () =>
  [...releases].sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );
