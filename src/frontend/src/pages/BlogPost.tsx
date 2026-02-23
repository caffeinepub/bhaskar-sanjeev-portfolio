import { useParams, Link } from '@tanstack/react-router';
import { ArrowLeft, Calendar, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ScrollReveal from '../components/ScrollReveal';
import { blogPosts } from '../data/blogData';

export default function BlogPost() {
  const { id } = useParams({ from: '/blog/$id' });
  const post = blogPosts.find(p => p.id === parseInt(id));

  if (!post) {
    return (
      <div className="pt-20 container mx-auto px-4 py-20 text-center">
        <h1 className="text-4xl font-bold mb-4">Post Not Found</h1>
        <Link to="/blog">
          <Button>Back to Blog</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-20">
      <article className="container mx-auto px-4 py-12 max-w-4xl">
        <ScrollReveal>
          <Link to="/blog">
            <Button variant="ghost" className="mb-8">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Blog
            </Button>
          </Link>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <div className="mb-8">
            <span className="px-3 py-1 rounded-full glass-card text-sm">{post.category}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">{post.title}</h1>
          <div className="flex items-center gap-6 text-muted-foreground mb-8">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              {post.author}
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              {post.date}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <img
            src={post.coverImage}
            alt={post.title}
            className="w-full h-96 object-cover rounded-2xl mb-12"
          />
        </ScrollReveal>

        <ScrollReveal delay={300}>
          <div className="prose prose-lg prose-invert max-w-none">
            {post.content.split('\n\n').map((paragraph, index) => (
              <p key={index} className="mb-6 text-lg text-muted-foreground leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={400}>
          <div className="mt-12 pt-8 border-t border-border">
            <h3 className="text-2xl font-bold mb-6">Related Posts</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {blogPosts
                .filter(p => p.id !== post.id && p.category === post.category)
                .slice(0, 2)
                .map(relatedPost => (
                  <Link key={relatedPost.id} to="/blog/$id" params={{ id: relatedPost.id.toString() }}>
                    <div className="glass-card p-4 hover-lift">
                      <img
                        src={relatedPost.coverImage}
                        alt={relatedPost.title}
                        className="w-full h-40 object-cover rounded-lg mb-3"
                      />
                      <h4 className="font-semibold mb-2 line-clamp-2">{relatedPost.title}</h4>
                      <p className="text-sm text-muted-foreground line-clamp-2">{relatedPost.excerpt}</p>
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        </ScrollReveal>
      </article>
    </div>
  );
}
