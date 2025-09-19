import { BlogPost, Book, Comment, User } from '../types';

export const mockUsers: User[] = [
  {
    id: '1',
    email: 'dr.smith@psychworld.com',
    name: 'Dr. Sarah Smith',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah',
    bio: 'Clinical psychologist with 15 years of experience',
    joinedAt: new Date('2020-01-15'),
  },
  {
    id: '2',
    email: 'mike.researcher@psychworld.com',
    name: 'Mike Johnson',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mike',
    bio: 'Research psychologist specializing in cognitive behavior',
    joinedAt: new Date('2021-03-22'),
  },
];

export const mockBlogs: BlogPost[] = [
  {
    id: '1',
    title: 'Understanding Cognitive Behavioral Therapy: A Comprehensive Guide',
    content: `Cognitive Behavioral Therapy (CBT) is one of the most widely researched and effective forms of psychotherapy. It focuses on identifying and changing negative thought patterns and behaviors that contribute to emotional distress.

## What is CBT?

CBT is based on the concept that our thoughts, feelings, and behaviors are interconnected. By changing negative or distorted thinking patterns, we can improve our emotional state and modify problematic behaviors.

## Core Principles

1. **Thought Awareness**: Learning to identify automatic negative thoughts
2. **Cognitive Restructuring**: Challenging and replacing negative thoughts with more balanced ones
3. **Behavioral Activation**: Engaging in activities that improve mood and well-being
4. **Skill Building**: Developing coping strategies and problem-solving skills

## Applications

CBT has been proven effective for treating:
- Depression
- Anxiety disorders
- PTSD
- Obsessive-compulsive disorder
- Eating disorders

The therapy typically involves 12-20 sessions and includes homework assignments to practice new skills between sessions.`,
    excerpt: 'Explore the fundamentals of Cognitive Behavioral Therapy and how it can help transform negative thought patterns into positive behavioral changes.',
    author: mockUsers[0],
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-10'),
    tags: ['CBT', 'Therapy', 'Mental Health', 'Psychology'],
    likes: 24,
    commentsCount: 8,
  },
  {
    id: '2',
    title: 'The Psychology of Habit Formation: Building Positive Routines',
    content: `Understanding how habits form is crucial for personal development and behavioral change. This post explores the neurological and psychological mechanisms behind habit formation.

## The Habit Loop

Every habit consists of three components:

1. **Cue**: The trigger that initiates the habit
2. **Routine**: The behavior itself
3. **Reward**: The benefit you gain from the behavior

## Neurological Basis

Habits are stored in the basal ganglia, a region of the brain associated with automatic behaviors. As habits become more ingrained, they require less conscious effort and become more automatic.

## Strategies for Building Good Habits

### Start Small
Begin with tiny habits that are easy to maintain. For example, if you want to exercise daily, start with just 5 minutes.

### Stack Habits
Link new habits to existing ones. After your morning coffee, immediately do your new habit.

### Environment Design
Modify your environment to make good habits easier and bad habits harder.

### Track Progress
Use a habit tracker to monitor your consistency and celebrate small wins.

## Breaking Bad Habits

- Identify triggers
- Replace the routine
- Find alternative rewards
- Use implementation intentions`,
    excerpt: 'Discover the science behind habit formation and learn practical strategies for building positive routines that stick.',
    author: mockUsers[1],
    createdAt: new Date('2024-01-08'),
    updatedAt: new Date('2024-01-08'),
    tags: ['Habits', 'Behavior Change', 'Neuroscience', 'Self-Improvement'],
    likes: 18,
    commentsCount: 5,
  },
  {
    id: '3',
    title: 'Mindfulness and Mental Health: The Science Behind Meditation',
    content: `Mindfulness meditation has gained significant attention in recent years, backed by extensive research showing its benefits for mental health and overall well-being.

## What is Mindfulness?

Mindfulness is the practice of paying attention to the present moment without judgment. It involves observing thoughts, feelings, and sensations as they arise without getting caught up in them.

## Scientific Benefits

Research has shown that regular mindfulness practice can:

- Reduce symptoms of anxiety and depression
- Improve attention and concentration
- Enhance emotional regulation
- Decrease stress and cortisol levels
- Strengthen the immune system
- Improve sleep quality

## Brain Changes

Neuroimaging studies reveal that mindfulness meditation can actually change brain structure:

- Increased gray matter in areas associated with learning and memory
- Reduced amygdala reactivity (less stress response)
- Strengthened prefrontal cortex (better decision-making)
- Enhanced connectivity between brain regions

## Getting Started

### Basic Mindfulness Exercise
1. Find a quiet, comfortable position
2. Focus on your breath
3. When your mind wanders, gently return attention to breathing
4. Start with 5-10 minutes daily

### Mindful Daily Activities
- Mindful eating
- Walking meditation
- Body scan exercises
- Loving-kindness meditation

## Integration into Therapy

Many therapeutic approaches now incorporate mindfulness:
- Mindfulness-Based Stress Reduction (MBSR)
- Mindfulness-Based Cognitive Therapy (MBCT)
- Dialectical Behavior Therapy (DBT)
- Acceptance and Commitment Therapy (ACT)`,
    excerpt: 'Explore the scientific evidence behind mindfulness meditation and learn how this ancient practice can improve modern mental health.',
    author: mockUsers[0],
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-01-05'),
    tags: ['Mindfulness', 'Meditation', 'Mental Health', 'Neuroscience'],
    likes: 31,
    commentsCount: 12,
  },
];

export const mockComments: Comment[] = [
  {
    id: '1',
    content: 'This is an excellent overview of CBT! I particularly appreciate how you explained the interconnection between thoughts, feelings, and behaviors. As someone who has benefited from CBT, I can attest to its effectiveness.',
    author: mockUsers[1],
    createdAt: new Date('2024-01-11'),
    blogPostId: '1',
    likes: 5,
  },
  {
    id: '2',
    content: 'Great article! Could you elaborate more on the homework assignments typically given in CBT? I\'m curious about practical examples.',
    author: {
      id: '3',
      email: 'student@psychology.edu',
      name: 'Alex Chen',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alex',
      bio: 'Psychology student',
      joinedAt: new Date('2023-09-01'),
    },
    createdAt: new Date('2024-01-12'),
    blogPostId: '1',
    likes: 2,
  },
];

export const mockBooks: Book[] = [
  {
    id: '1',
    title: 'Thinking, Fast and Slow',
    author: 'Daniel Kahneman',
    description: 'A groundbreaking tour of the mind that explains the two systems that drive the way we think and offers practical insights into how we make decisions.',
    coverUrl: 'https://images.pexels.com/photos/159866/books-book-pages-read-literature-159866.jpeg?auto=compress&cs=tinysrgb&w=300',
    category: 'Cognitive Psychology',
    rating: 4.8,
    publishedYear: 2011,
    isbn: '978-0374533557',
  },
  {
    id: '2',
    title: 'The Body Keeps the Score',
    author: 'Bessel van der Kolk',
    description: 'A pioneering researcher transforms our understanding of trauma and offers a bold new paradigm for healing.',
    coverUrl: 'https://images.pexels.com/photos/1089930/pexels-photo-1089930.jpeg?auto=compress&cs=tinysrgb&w=300',
    category: 'Clinical Psychology',
    rating: 4.9,
    publishedYear: 2014,
    isbn: '978-0670785933',
  },
  {
    id: '3',
    title: 'Atomic Habits',
    author: 'James Clear',
    description: 'An easy and proven way to build good habits and break bad ones through tiny changes that deliver remarkable results.',
    coverUrl: 'https://images.pexels.com/photos/1029141/pexels-photo-1029141.jpeg?auto=compress&cs=tinysrgb&w=300',
    category: 'Behavioral Psychology',
    rating: 4.7,
    publishedYear: 2018,
    isbn: '978-0735211292',
  },
  {
    id: '4',
    title: 'Man\'s Search for Meaning',
    author: 'Viktor E. Frankl',
    description: 'A Holocaust survivor\'s profound meditation on the human search for meaning and purpose in life.',
    coverUrl: 'https://images.pexels.com/photos/1029141/pexels-photo-1029141.jpeg?auto=compress&cs=tinysrgb&w=300',
    category: 'Existential Psychology',
    rating: 4.9,
    publishedYear: 1946,
    isbn: '978-0807014295',
  },
  {
    id: '5',
    title: 'The Psychopath Test',
    author: 'Jon Ronson',
    description: 'A captivating journey through the world of madness that examines how we define mental illness.',
    coverUrl: 'https://images.pexels.com/photos/159866/books-book-pages-read-literature-159866.jpeg?auto=compress&cs=tinysrgb&w=300',
    category: 'Abnormal Psychology',
    rating: 4.5,
    publishedYear: 2011,
    isbn: '978-1594485756',
  },
  {
    id: '6',
    title: 'Mindset: The New Psychology of Success',
    author: 'Carol S. Dweck',
    description: 'Reveals how our beliefs about our abilities affect our success and provides a roadmap to achieving our potential.',
    coverUrl: 'https://images.pexels.com/photos/1089930/pexels-photo-1089930.jpeg?auto=compress&cs=tinysrgb&w=300',
    category: 'Educational Psychology',
    rating: 4.6,
    publishedYear: 2006,
    isbn: '978-0345472328',
  },
];