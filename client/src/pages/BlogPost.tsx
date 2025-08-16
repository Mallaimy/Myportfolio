import { useParams, Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, Calendar, Clock, Share2, BookOpen } from "lucide-react";
import type { BlogPost as BlogPostType } from "@shared/schema";

export default function BlogPost() {
  const { slug } = useParams();
  const { toast } = useToast();
  
  const { data: post, isLoading, error } = useQuery<BlogPostType>({
    queryKey: ["/api/blog", slug],
    retry: false,
  });

  useEffect(() => {
    if (post) {
      document.title = `${post.title} | Abakar Mahamat Mallah`;
      // Update meta description
      const metaDescription = document.querySelector('meta[name="description"]');
      if (metaDescription && post.excerpt) {
        metaDescription.setAttribute('content', post.excerpt);
      }
    }
  }, [post]);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: post?.title || '',
          text: post?.excerpt || '',
          url: window.location.href,
        });
      } catch (err) {
        // User cancelled sharing
      }
    } else {
      // Fallback: copy to clipboard
      try {
        await navigator.clipboard.writeText(window.location.href);
        toast({
          title: "Link Copied",
          description: "Blog post link copied to clipboard!",
        });
      } catch (err) {
        toast({
          title: "Error",
          description: "Failed to copy link to clipboard",
          variant: "destructive",
        });
      }
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white dark:bg-slate-950" data-testid="blog-post-loading">
        <Navigation />
        <div className="pt-24 pb-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="animate-pulse">
              <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded mb-4 w-3/4"></div>
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded mb-8 w-1/2"></div>
              <div className="h-64 bg-gray-200 dark:bg-gray-700 rounded mb-8"></div>
              <div className="space-y-4">
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="min-h-screen bg-white dark:bg-slate-950" data-testid="blog-post-error">
        <Navigation />
        <div className="pt-24 pb-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <Card className="p-12">
              <CardContent>
                <BookOpen className="w-16 h-16 mx-auto text-gray-400 mb-6" />
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  Blog Post Not Found
                </h1>
                <p className="text-gray-600 dark:text-gray-300 mb-8">
                  The blog post you're looking for doesn't exist or has been moved.
                </p>
                <Link href="/">
                  <Button className="bg-aws-blue hover:bg-aws-dark" data-testid="back-home-button">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Home
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!post.published) {
    return (
      <div className="min-h-screen bg-white dark:bg-slate-950" data-testid="blog-post-unpublished">
        <Navigation />
        <div className="pt-24 pb-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <Card className="p-12">
              <CardContent>
                <BookOpen className="w-16 h-16 mx-auto text-gray-400 mb-6" />
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  Blog Post Not Available
                </h1>
                <p className="text-gray-600 dark:text-gray-300 mb-8">
                  This blog post is currently in draft mode and not publicly available.
                </p>
                <Link href="/">
                  <Button className="bg-aws-blue hover:bg-aws-dark" data-testid="back-home-button">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Home
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950" data-testid="blog-post-page">
      <Navigation />
      
      {/* Blog Post Content */}
      <article className="pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back Button */}
          <div className="mb-8">
            <Link href="/">
              <Button variant="outline" size="sm" data-testid="back-button">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </Link>
          </div>

          {/* Post Header */}
          <header className="mb-12">
            <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-4">
              <Calendar className="w-4 h-4 mr-2" />
              <time data-testid="post-date">
                {new Date(post.createdAt!).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </time>
              {post.readTime && (
                <>
                  <span className="mx-3">•</span>
                  <Clock className="w-4 h-4 mr-2" />
                  <span data-testid="post-read-time">{post.readTime} min read</span>
                </>
              )}
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6 leading-tight" data-testid="post-title">
              {post.title}
            </h1>

            {post.excerpt && (
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed" data-testid="post-excerpt">
                {post.excerpt}
              </p>
            )}

            {/* Tags */}
            {post.tags && post.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-8">
                {post.tags.map((tag, index) => (
                  <Badge
                    key={index}
                    variant="secondary"
                    className="tag"
                    data-testid={`post-tag-${index}`}
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            )}

            {/* Share Button */}
            <div className="flex items-center justify-between border-b border-gray-200 dark:border-gray-700 pb-8">
              <div className="flex space-x-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleShare}
                  data-testid="share-button"
                >
                  <Share2 className="w-4 h-4 mr-2" />
                  Share
                </Button>
              </div>
            </div>
          </header>

          {/* Featured Image */}
          {post.imageUrl && (
            <div className="mb-12">
              <img
                src={post.imageUrl}
                alt={post.title}
                className="w-full h-auto rounded-xl shadow-xl"
                data-testid="post-featured-image"
              />
            </div>
          )}

          {/* Post Content */}
          <div className="prose prose-lg prose-gray dark:prose-invert max-w-none" data-testid="post-content">
            {post.content.split('\n\n').map((paragraph, index) => {
              // Simple markdown-like rendering
              if (paragraph.startsWith('# ')) {
                return <h1 key={index}>{paragraph.slice(2)}</h1>;
              }
              if (paragraph.startsWith('## ')) {
                return <h2 key={index}>{paragraph.slice(3)}</h2>;
              }
              if (paragraph.startsWith('### ')) {
                return <h3 key={index}>{paragraph.slice(4)}</h3>;
              }
              if (paragraph.startsWith('> ')) {
                return <blockquote key={index}>{paragraph.slice(2)}</blockquote>;
              }
              if (paragraph.startsWith('- ') || paragraph.startsWith('* ')) {
                const items = paragraph.split('\n').filter(item => item.startsWith('- ') || item.startsWith('* '));
                return (
                  <ul key={index}>
                    {items.map((item, itemIndex) => (
                      <li key={itemIndex}>{item.slice(2)}</li>
                    ))}
                  </ul>
                );
              }
              if (paragraph.match(/^\d+\. /)) {
                const items = paragraph.split('\n').filter(item => item.match(/^\d+\. /));
                return (
                  <ol key={index}>
                    {items.map((item, itemIndex) => (
                      <li key={itemIndex}>{item.replace(/^\d+\. /, '')}</li>
                    ))}
                  </ol>
                );
              }
              if (paragraph.includes('```')) {
                const codeMatch = paragraph.match(/```(\w*)\n([\s\S]*?)```/);
                if (codeMatch) {
                  return (
                    <pre key={index}>
                      <code className={codeMatch[1] ? `language-${codeMatch[1]}` : ''}>
                        {codeMatch[2]}
                      </code>
                    </pre>
                  );
                }
              }
              
              // Regular paragraph with inline formatting
              let formattedParagraph = paragraph
                .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                .replace(/\*(.*?)\*/g, '<em>$1</em>')
                .replace(/`(.*?)`/g, '<code>$1</code>')
                .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
              
              return (
                <p key={index} dangerouslySetInnerHTML={{ __html: formattedParagraph }} />
              );
            })}
          </div>

          {/* Post Footer */}
          <footer className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-700">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="mb-4 md:mb-0">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Written by <strong>Abakar Mahamat Mallah</strong>
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-500">
                  Junior Cloud Solution Architect & AWS Certified Cloud Practitioner
                </p>
              </div>
              
              <div className="flex space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleShare}
                  data-testid="footer-share-button"
                >
                  <Share2 className="w-4 h-4 mr-2" />
                  Share this post
                </Button>
              </div>
            </div>
          </footer>
        </div>
      </article>

      <Footer />
    </div>
  );
}
