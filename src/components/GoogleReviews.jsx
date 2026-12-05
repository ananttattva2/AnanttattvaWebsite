import React from 'react';
import {ArrowUpRight} from 'lucide-react';
import {clientReviews,googleReviewsUrl} from '../sustainability-content';
import './google-reviews.css';
export function GoogleReviews(){return <><div className="review-grid google-review-grid">{clientReviews.map(review=><a className="google-review-card" key={review.name} href={googleReviewsUrl} target="_blank" rel="noopener noreferrer" aria-label={'Read '+review.name+'’s review on Google Maps'}><div className="google-review-name"><h3>{review.name}</h3><ArrowUpRight size={22}/></div><div className="google-review-stars" aria-label="5 out of 5 stars">★★★★★</div><p>{review.text}</p><span className="google-review-source">Google review <ArrowUpRight size={14}/></span></a>)}</div><p className="google-reviews-link"><a href={googleReviewsUrl} target="_blank" rel="noopener noreferrer">See our reviews on Google <ArrowUpRight size={17}/></a></p></>}
