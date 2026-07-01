export const users = Array.from({ length: 15 }).map((_, i) => ({
  id: `user-${i + 1}`,
  name: `User ${i + 1}`,
  username: `user_${i + 1}`,
  avatar: `https://i.pravatar.cc/150?img=${i + 1}`,
  bio: `This is the bio for User ${i + 1}. Living the aesthetic life.`,
  verified: i % 3 === 0,
  followers: Math.floor(Math.random() * 10000),
  following: Math.floor(Math.random() * 1000),
}));

export const posts = Array.from({ length: 20 }).map((_, i) => ({
  id: `post-${i + 1}`,
  userId: `user-${(i % 15) + 1}`,
  image: `https://picsum.photos/seed/aura${i}/600/600`,
  caption: `Exploring the aesthetic. Vibe ${i + 1} #aura #culture`,
  likes: Math.floor(Math.random() * 1000),
  comments: Math.floor(Math.random() * 100),
  timestamp: new Date(Date.now() - Math.random() * 10000000000).toISOString(),
}));

export const reels = Array.from({ length: 8 }).map((_, i) => ({
  id: `reel-${i + 1}`,
  userId: `user-${(i % 15) + 1}`,
  videoUrl: `https://picsum.photos/seed/reel${i}/400/800`, // Simulating video with tall image for now
  description: `Aesthetic reel ${i + 1} #vibe`,
  likes: Math.floor(Math.random() * 10000),
  comments: Math.floor(Math.random() * 1000),
  music: `Original Audio - user_${(i % 15) + 1}`,
}));

export const notifications = Array.from({ length: 15 }).map((_, i) => ({
  id: `notif-${i + 1}`,
  userId: `user-${(i % 15) + 1}`,
  type: i % 3 === 0 ? 'like' : i % 3 === 1 ? 'comment' : 'follow',
  content: i % 3 === 0 ? 'liked your post.' : i % 3 === 1 ? 'commented: "Love this vibe!"' : 'started following you.',
  timestamp: new Date(Date.now() - Math.random() * 100000000).toISOString(),
  read: i > 5,
}));

export const conversations = Array.from({ length: 5 }).map((_, i) => ({
  id: `conv-${i + 1}`,
  userId: `user-${i + 2}`,
  lastMessage: `Hey, how's it going?`,
  timestamp: new Date(Date.now() - Math.random() * 10000000).toISOString(),
  unread: i < 2,
  messages: [
    { id: `m1`, senderId: `user-${i + 2}`, text: `Hey, love your recent post!`, timestamp: new Date(Date.now() - 5000000).toISOString() },
    { id: `m2`, senderId: `user-1`, text: `Thanks so much! Means a lot.`, timestamp: new Date(Date.now() - 4000000).toISOString() },
    { id: `m3`, senderId: `user-${i + 2}`, text: `Hey, how's it going?`, timestamp: new Date(Date.now() - 3000000).toISOString() },
  ]
}));

export const products = Array.from({ length: 20 }).map((_, i) => ({
  id: `prod-${i + 1}`,
  name: `Aesthetic Item ${i + 1}`,
  price: (Math.random() * 100 + 10).toFixed(2),
  image: `https://picsum.photos/seed/product${i}/400/400`,
  sellerId: `user-${(i % 15) + 1}`,
  rating: (Math.random() * 2 + 3).toFixed(1),
}));

export const communities = Array.from({ length: 10 }).map((_, i) => ({
  id: `comm-${i + 1}`,
  name: `Culture Hub ${i + 1}`,
  members: Math.floor(Math.random() * 50000),
  description: `A community for discussing aesthetics and culture.`,
  image: `https://picsum.photos/seed/comm${i}/800/400`,
}));

export const events = Array.from({ length: 8 }).map((_, i) => ({
  id: `event-${i + 1}`,
  name: `Underground Meetup ${i + 1}`,
  date: new Date(Date.now() + Math.random() * 10000000000).toISOString(),
  location: `Neo-Tokyo Sector ${i + 1}`,
  attendees: Math.floor(Math.random() * 500),
  image: `https://picsum.photos/seed/event${i}/600/400`,
}));

export const currentUser = users[0];
