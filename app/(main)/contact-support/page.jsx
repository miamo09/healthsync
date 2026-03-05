"use client";

import React, { useEffect, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Star, MessageSquare, Loader2 } from "lucide-react";
import {
  submitSupportTicket,
  submitReview,
  getRecentReviews,
} from "@/actions/support";
import PageHeader from "@/components/page-header";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner"; // Or use a simple alert/state if you don't have Sonner

export default function SupportAndReviewPage() {
  const [rating, setRating] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch reviews on load
  const fetchReviews = async () => {
    const data = await getRecentReviews();
    setReviews(data);
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  // --- HANDLERS ---

  async function handleSupportSubmit(formData) {
    setLoading(true);
    const result = await submitSupportTicket(formData);
    setLoading(false);

    if (result.success) {
      toast.success(result.message);
      // Optional: reset form
    } else {
      toast.error(result.error);
    }
  }

  async function handleReviewSubmit() {
    if (rating === 0 || !reviewText) {
      toast.error("Please provide a rating and a comment");
      return;
    }

    setLoading(true);
    const result = await submitReview(rating, reviewText);
    setLoading(false);

    if (result.success) {
      toast.success(result.message);
      setRating(0);
      setReviewText("");
      fetchReviews(); // Refresh list
    } else {
      toast.error(result.error);
    }
  }

  return (
    <div className="container mx-auto px-4 py-12 full-screen">
      <div className="flex justify-start mb-2">
        <PageHeader backLink={`/`} backLabel={`Back to Home`} />
      </div>

      <div className="container text-center mx-auto max-w-4xl space-y-10">
        <Badge
          variant="outline"
          className="border-blue-700/30 text-blue-400 text-sm font-medium"
        >
          Contact Support
        </Badge>

        <h1 className="text-4xl md:text-5xl font-bold gradient-title">
          Tell us what's working and what can be better.
        </h1>

        <Tabs defaultValue="support" className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-muted/20 border border-blue-600/30 h-14">
            <TabsTrigger
              value="support"
              className="flex-1 md:flex md:items-center md:px-4 md:py-3 w-full data-[state=active]:text-blue-600 font-bold text-muted-foreground"
            >
              Support
            </TabsTrigger>
            <TabsTrigger
              value="review"
              className="flex-1 md:flex md:items-center md:px-4 md:py-3 w-full data-[state=active]:text-blue-600 font-bold text-muted-foreground"
            >
              Leave a Review
            </TabsTrigger>
          </TabsList>

          {/* --- SUPPORT TAB --- */}
          <TabsContent value="support">
            <Card className="border-blue-600/30 bg-muted/5">
              <CardHeader>
                <CardTitle className="text-blue-500">Contact Us</CardTitle>
              </CardHeader>
              <CardContent>
                <form
                  action={handleSupportSubmit}
                  className="space-y-4 text-left"
                >
                  <Input
                    name="name"
                    placeholder="Your Name"
                    className="border-blue-600/30"
                    required
                  />
                  <Input
                    name="email"
                    type="email"
                    placeholder="Your Email"
                    className="border-blue-600/30"
                    required
                  />
                  <Input
                    name="subject"
                    placeholder="Subject"
                    className="border-blue-600/30"
                    required
                  />
                  <Textarea
                    name="message"
                    placeholder="How can we help?"
                    className="border-blue-600/30"
                    required
                  />
                  <Button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-blue-600 hover:bg-blue-700"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      "Submit"
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          {/* --- REVIEW TAB --- */}
          <TabsContent value="review">
            <Card className="border-blue-600/30 bg-muted/5">
              <CardHeader>
                <CardTitle className="text-blue-500">Your Feedback</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-center gap-2 mb-4">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      onClick={() => setRating(s)}
                      className={`cursor-pointer h-8 w-8 ${s <= rating ? "fill-blue-500 text-blue-500" : "text-blue-500/30"}`}
                    />
                  ))}
                </div>
                <Textarea
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder="Tell us about your experience..."
                  className="border-blue-600/30 text-blue-500"
                />
                <Button
                  onClick={handleReviewSubmit}
                  disabled={loading}
                  className="w-full bg-blue-600 hover:bg-blue-700"
                >
                    {loading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Posting...
                      </> 
                  ) : (
                    "Post Review"
                  )}
                </Button>
              </CardContent>
            </Card>

            <section className="space-y-6 p-6 mt-10">
              <h2 className="text-2xl font-bold text-blue-500 flex items-center gap-2">
                <MessageSquare className="h-6 w-6" /> Recent Reviews
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {reviews.length > 0 ? (
                  reviews.map((r) => (
                    <Card key={r.id} className="border-blue-600/30 bg-muted/10">
                      <CardContent className="pt-4 text-left">
                        <div className="flex gap-1 mb-2">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-3 w-3 ${i < r.rating ? "fill-blue-500 text-blue-500" : "text-blue-500/20"}`}
                            />
                          ))}
                        </div>
                        <p className="text-muted-foreground italic text-sm">
                          "{r.comment}"
                        </p>
                        <div className="mt-4 flex justify-between items-center text-[10px] text-blue-500 uppercase font-bold">
                          <span>{r.user?.name || "Anonymous"}</span>
                          <span>
                            {new Date(r.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  <p>No reviews yet.</p>
                )}
              </div>
            </section>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
