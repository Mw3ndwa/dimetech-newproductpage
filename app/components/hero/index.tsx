"use client";
import { Box, Stack } from "@chakra-ui/react";
import { useEffect, useRef, useState } from "react";
import VideoJS from "../common/video";
import type Player from "video.js/dist/types/player";
import videojs from "video.js";

const HeroSection = () => {
  const playerRef = useRef<Player | null>(null);

  const videoJsOptions = {
    autoplay: true,
    loop: true,
    controls: false,
    responsive: true,
    muted: true,
    fluid: true,
    fill: true,
    preload: "auto",

    sources: [
      {
        src: "https://res.cloudinary.com/duzmcqimi/video/upload/v1703159024/dimetech-assets/ehtkstglnuzjxws3anmr.mp4",
        type: "video/mp4",
      },
    ],
  };

  const handlePlayerReady = (player: Player) => {
    playerRef.current = player;

    // You can handle player events here, for example:
    player.on("waiting", () => {
      videojs.log("player is waiting");
    });

    player.on("dispose", () => {
      videojs.log("player will dispose");
    });
  };

  return (
    <Box
      as="section"
      h={{ base: "30vh", sm: "40vh", md: "90vh" }}
      overflow="hidden"
    >
      <VideoJS options={videoJsOptions} onReady={handlePlayerReady} />
    </Box>
  );
};

export default HeroSection;
