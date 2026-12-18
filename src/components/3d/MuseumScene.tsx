import React from 'react';
import { Floor } from './hall/Floor';
import { Architecture } from './hall/Architecture';
import { Dome } from './hall/Dome';
import { Plaza } from './hall/Plaza';
import { ForegroundShowcase } from './hall/ForegroundShowcase';
import { NusantaraFloorMap } from './hall/NusantaraFloorMap';
import { GrandHeritageGallery } from './hall/GrandHeritageGallery';
import { FloatingCulturalArtifacts } from './hall/FloatingCulturalArtifacts';
import { IslandZones } from './zones/IslandZones';
import { IndonesiaGlobe } from './globe/IndonesiaGlobe';

/** Komposisi seluruh museum: arsitektur aula, plaza, peta lantai, galeri, artefak melayang, globe, dan lima zona pulau. */
export const MuseumScene: React.FC = () => (
  <group>
    <Floor />
    <Architecture />
    <Dome />
    <Plaza />
    <NusantaraFloorMap />
    <GrandHeritageGallery />
    <FloatingCulturalArtifacts />
    <ForegroundShowcase />
    <IndonesiaGlobe />
    <IslandZones />
  </group>
);
