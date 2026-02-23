import { Link } from '@tanstack/react-router';
import { Calendar, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { type BlogPost } from '../data/blogData';

interface BlogCardProps {
  post: BlogPost;
}

export default function BlogCard({ post }: BlogCardProps) {
  return (
    <div className="glass-card overflow-hidden group hover-lift h-full flex flex-col">
      <div className="relative overflow-hidden aspect-[16/9]">
        <img
          src={post.coverImage}
          alt={post.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 rounded-full glass-card text-sm">{post.category}</span>
        </div>
      </div>
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
          <div className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            {post.date}
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            5 min read
          </div>
        </div>
        <h3 className="text-xl font-semibold mb-3 line-clamp-2">{post.title}</h3>
        <p className="text-muted-foreground mb-4 line-clamp-3 flex-1">{post.excerpt}</p>
        <Link to="/blog/$id" params={{ id: post.id.toString() }}>
          <Button variant="outline" className="w-full">
            Read More
          </Button>
        </Link>
      </div>
    </div>
  );
}
