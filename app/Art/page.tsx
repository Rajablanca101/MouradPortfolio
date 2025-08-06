"use client";
import React from "react";
import useScrollToHash from "../../src/components/HeaderFooter/Footer/Hooks/useScrollToHash/useScrollToHash";

// Import art-related components
import ArtDream from "../../src/components/Banner/ArtBanners/ArtDream/ArtDream";
import ArtIvyStreet from "../../src/components/Banner/ArtBanners/ArtIvyStreet/ArtIvyStreet";
import ArtKasbah from "../../src/components/Banner/ArtBanners/ArtKasbah/ArtKasbah";
import ArtLincoln from "../../src/components/Banner/ArtBanners/ArtLincoln/ArtLincoln";
import ArtMandala from "../../src/components/Banner/ArtBanners/ArtMandala/ArtMandala";
import ArtMassHall from "../../src/components/Banner/ArtBanners/ArtMassHall/ArtMassHall";
import ArtVanGogh from "../../src/components/Banner/ArtBanners/ArtVanGogh/ArtVanGogh";
import SVGArt from "../../src/components/SVGS/SVGArt/SVGArt";

const Art = React.memo(function Art() {
  useScrollToHash();

  return (
    <div id="main" className="art-page">
      <div id="art-banner">
        <SVGArt />
      </div>
      <div id="mass-hall">
        <ArtMassHall />
      </div>
      <div id="art-dream">
        <ArtDream />
      </div>
      <div id="art-ivy-street">
        <ArtIvyStreet />
      </div>
      <div id="art-kasbah">
        <ArtKasbah />
      </div>
      <div id="art-lincoln">
        <ArtLincoln />
      </div>
      <div id="art-mandala">
        <ArtMandala />
      </div>

      <div id="art-van-gogh">
        <ArtVanGogh />
      </div>
    </div>
  );
});

export default function ArtPage() {
  return <Art />;
}
