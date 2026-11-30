import React from "react";
import DescCard from "./descriptionCard.jsx";
import descCardContent from "./descriptionCard-content.jsx";
import FeaturesCard from "./features-card.jsx";
import featureContent from "./feature-content.jsx";
import ReviewCard from "./reviewCard.jsx";
import reviewCardContent from "./reviewCard-content.jsx";

function MainContent() {
    const selectedDesc1 = descCardContent.find(item => item.id === 1);
    const selectedDesc2 = descCardContent.find(item => item.id === 2);
    const selectedDesc3 = descCardContent.find(item => item.id === 3);
    return (
        <div>
            <div>
                {selectedDesc1 && (<DescCard key={selectedDesc1.id}
                    DescImage={selectedDesc1.imageSrc}
                    DescImgAlt={selectedDesc1.imageAlt}
                    DescTitle={selectedDesc1.title}
                    DescContent={selectedDesc1.description}
                    DescButton={selectedDesc1.buttonText}
                />)}
            </div>
            <div className="curvy-backgound">
                <img className="bg-curvy-desktop" src="/images/bg-curvy-desktop.svg" alt="bg-curvy-desktop" />
                <img className="bg-curvy-mobile" src="/images/bg-curvy-mobile.svg" alt="bg-curvy-mobile" />
            </div>
            <div className="dark-container">
                <div id="features" className="features-section">
                    {featureContent.map(cardEntry => {
                        return <FeaturesCard key={cardEntry.key}
                            IconImg={cardEntry.img}
                            ImgAlt={cardEntry.imageAlt}
                            Title={cardEntry.title}
                            Content={cardEntry.content} />
                    })}
                </div>

                <div>
                    {selectedDesc2 && (<DescCard key={selectedDesc2.id}
                        DescImage={selectedDesc2.imageSrc}
                        DescImgAlt={selectedDesc2.imageAlt}
                        DescTitle={selectedDesc2.title}
                        DescContent={selectedDesc2.description}
                        DescContent2={selectedDesc2.description2}
                        DescLink={selectedDesc2.linkText}
                        LinkIcon={selectedDesc2.arrowIconSrc}
                        IconAlt={selectedDesc2.iconImageAlt}
                        WhiteArrowIcon={selectedDesc2.arrowWhiteSrc}
                        extraClassName="Description2"
                    />)}
                </div>

                <div id="reviews" className="quot-review-container">
                <img className="bg-quotes" src="images/bg-quotes.png" alt="bg-quotes" />        
                <div className="review-container">
                    {reviewCardContent.map(reviewEntry => {
                        return <ReviewCard key={reviewEntry.key}
                            Review={reviewEntry.review}
                            UserImg={reviewEntry.imageSrc}
                            UserAltImg={reviewEntry.imageAlt}
                            UserName={reviewEntry.userName}
                            UserRole={reviewEntry.userRole}
                        />
                    })}
                </div>
                </div>

                <div id="description3">
                    {selectedDesc3 && (<DescCard key={selectedDesc3.id}
                        DescTitle={selectedDesc3.title}
                        DescContent={selectedDesc3.description}
                        showEmailInput={selectedDesc3.showEmailInput}
                        DescButton={selectedDesc3.buttonText}
                        extraClassName="Description3"
                    />)}
                </div>
            </div>
        </div>

    )
}

export default MainContent;