import React, { useState } from 'react';
import pic1 from "../carouselPics/pic1.jpg";
import pic2 from "../carouselPics/pic2.jpg";
import pic3 from "../carouselPics/pic3.jpg";
import '../styles/Shop.css';

import DragonSlayer from "../shopPics/DragonSlayer.jpg";
import TheLastStand from "../shopPics/TheLastStand.jpg";
import MissionImpossible from "../shopPics/MissionImpossible.jpg";
import SpeedChase from "../shopPics/SpeedChase.jpg";
import UrbanHero from "../shopPics/UrbanHero.jpg";
import BattleFront from "../shopPics/BattleFront.jpg";

import DragonSlayerPDF from "../shopPics/actionpdfs/dragonslayer.pdf";
import TheLastStandPDF from "../shopPics/actionpdfs/thelaststand.pdf";
import MissionImpossiblePDF from "../shopPics/actionpdfs/missionimpossible.pdf";
import SpeedChasePDF from "../shopPics/actionpdfs/speedchase.pdf";
import UrbanHeroPDF from "../shopPics/actionpdfs/urbanhero.pdf";
import BattleFrontPDF from "../shopPics/actionpdfs/battlefront.pdf";

import EnchantedForest from '../shopPics/EnchantedForest.jpg';
import DragonsQuest from '../shopPics/DragonsQuest.jpg';
import WizardsLegacy from '../shopPics/WizardsLegacy.jpg';
import MoonlightKingdom from '../shopPics/MoonlightKingdom.jpg';
import CrystalCavern from '../shopPics/CrystalCavern.jpg';
import SorcerersPath from '../shopPics/SorcerersPath.jpg';

import EnchantedForestPdf from '../shopPics/fantasypdfs/EnchantedForest.pdf';
import DragonsQuestPdf from '../shopPics/fantasypdfs/DragonsQuest.pdf';
import WizardsLegacyPdf from '../shopPics/fantasypdfs/WizardsLegacy.pdf';
import MoonlightKingdomPdf from '../shopPics/fantasypdfs/MoonlightKingdom.pdf';
import CrystalCavernPdf from '../shopPics/fantasypdfs/TheCrystalCavern.pdf';
import SorcerersPathPdf from '../shopPics/fantasypdfs/SorcerersPath.pdf';

import MagicalTreehouseImg from "../shopPics/MagicalTreehouse.jpg";
import BraveLittleSquirrelImg from "../shopPics/BraveLittleSquirrel.jpg";
import LostPuppyAdventureImg from "../shopPics/LostPuppyAdventure.jpg";
import RainbowIslandImg from "../shopPics/RainbowIsland.jpg";
import TinyDragonImg from "../shopPics/TinyDragon.jpg";
import EnchantedGardenImg from "../shopPics/EnchantedGarden.jpg";

import MagicalTreehousePDF from "../shopPics/childrenpdfs/The_Magical_Tree_House.pdf";
import BraveLittleSquirrelPDF from "../shopPics/childrenpdfs/The_Brave_Little_Squirrel.pdf";
import LostPuppyAdventurePDF from "../shopPics/childrenpdfs/The_Lost_Puppy_Adventure.pdf";
import RainbowIslandPDF from "../shopPics/childrenpdfs/Rainbow_Island.pdf";
import TinyDragonPDF from "../shopPics/childrenpdfs/The_Tiny_Dragon.pdf";
import EnchantedGardenPDF from "../shopPics/childrenpdfs/The_Enchanted_Garden.pdf";

export default function Shop() {
  const [search, setSearch] = useState("");

  const books = [
    { id: 1, title: "Dragon Slayer", category: "Action", description: "A fearless warrior fights dragons to save his kingdom.", image: DragonSlayer, pdf: DragonSlayerPDF },
    { id: 2, title: "The Last Stand", category: "Action", description: "A soldier battles against overwhelming odds.", image: TheLastStand, pdf: TheLastStandPDF },
    { id: 3, title: "Mission Impossible", category: "Action", description: "A covert mission with high stakes.", image: MissionImpossible, pdf: MissionImpossiblePDF },
    { id: 4, title: "Speed Chase", category: "Action", description: "Fast cars, danger, and adrenaline-filled adventure.", image: SpeedChase, pdf: SpeedChasePDF },
    { id: 5, title: "Urban Hero", category: "Action", description: "A vigilante fights crime in a chaotic city.", image: UrbanHero, pdf: UrbanHeroPDF },
    { id: 6, title: "Battlefront", category: "Action", description: "A soldier's journey through a war-torn land.", image: BattleFront, pdf: BattleFrontPDF }
  ];

  const fantasyBooks = [
    { id: 1, title: "Enchanted Forest", category: "Fantasy", description: "A young adventurer explores a magical forest full of secrets.", image: EnchantedForest, pdf: EnchantedForestPdf },
    { id: 2, title: "Dragon's Quest", category: "Fantasy", description: "A brave knight embarks on a quest to find the last dragon.", image: DragonsQuest, pdf: DragonsQuestPdf },
    { id: 3, title: "Wizard's Legacy", category: "Fantasy", description: "A hidden wizard passes on a powerful legacy to a new apprentice.", image: WizardsLegacy, pdf: WizardsLegacyPdf },
    { id: 4, title: "Moonlight Kingdom", category: "Fantasy", description: "A kingdom bathed in moonlight faces a mysterious threat.", image: MoonlightKingdom, pdf: MoonlightKingdomPdf },
    { id: 5, title: "The Crystal Cavern", category: "Fantasy", description: "Adventurers uncover a cavern filled with magical crystals.", image: CrystalCavern, pdf: CrystalCavernPdf },
    { id: 6, title: "Sorcerer's Path", category: "Fantasy", description: "A young sorcerer travels the path of power and wisdom.", image: SorcerersPath, pdf: SorcerersPathPdf }
  ];

  const childrenBooks = [
    { id: 1, title: "The Magical Treehouse", category: "Children", description: "Lucy and her brother discover a treehouse that can take them to magical lands.", image: MagicalTreehouseImg, pdf: MagicalTreehousePDF },
    { id: 2, title: "The Brave Little Squirrel", category: "Children", description: "A tiny squirrel goes on a journey to save his forest friends.", image: BraveLittleSquirrelImg, pdf: BraveLittleSquirrelPDF },
    { id: 3, title: "The Lost Puppy Adventure", category: "Children", description: "A young puppy gets lost in the big city and finds new friends.", image: LostPuppyAdventureImg, pdf: LostPuppyAdventurePDF },
    { id: 4, title: "Rainbow Island", category: "Children", description: "Children explore an island where every color has its own magic.", image: RainbowIslandImg, pdf: RainbowIslandPDF },
    { id: 5, title: "The Tiny Dragon", category: "Children", description: "A small dragon learns to breathe fire and find his courage.", image: TinyDragonImg, pdf: TinyDragonPDF },
    { id: 6, title: "The Enchanted Garden", category: "Children", description: "A secret garden is filled with talking flowers and playful animals.", image: EnchantedGardenImg, pdf: EnchantedGardenPDF }
  ];


  const filteredBooks = books.filter(book =>
    book.title.toLowerCase().includes(search.toLowerCase())
  );

  const filteredFantasyBooks = fantasyBooks.filter(book =>
    book.title.toLowerCase().includes(search.toLowerCase())
  );

  const filteredChildrenBooks = childrenBooks.filter(book =>
    book.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="carousel-wrapper mb-5">
        <div id="bookCarousel" className="carousel slide" data-bs-ride="carousel" data-bs-interval="1500">
          <div className="carousel-inner">
            <div className="carousel-item active">
              <img src={pic1} className="d-block w-100" alt="Book Slide 1" />
            </div>
            <div className="carousel-item">
              <img src={pic2} className="d-block w-100" alt="Book Slide 2" />
            </div>
            <div className="carousel-item">
              <img src={pic3} className="d-block w-100" alt="Book Slide 3" />
            </div>
          </div>
          <button className="carousel-control-prev" type="button" data-bs-target="#bookCarousel" data-bs-slide="prev">
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#bookCarousel" data-bs-slide="next">
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
          </button>
        </div>
      </div>
 <div className="search-wrapper">
        <input
          type="text"
          placeholder="Search books..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-bar"
        />
      </div>
     
      <h2 className="category-title">Action Books</h2>
      <div className="books-grid">
        {filteredBooks.map(book => (
          <div key={book.id} className="book-card">
            <img src={book.image} alt={book.title} className="book-image"/>
            <h3>{book.title}</h3>
            <p>{book.description}</p>
            <a href={book.pdf} download className="download-button">Download</a>
          </div>
        ))}
        {filteredBooks.length === 0 && <p>No books found.</p>}
      </div>

      <hr className="section-divider" />

    
      <h2 className="category-title mt-5">Fantasy Books</h2>
      <div className="books-grid">
        {filteredFantasyBooks.map(book => (
          <div key={book.id} className="book-card">
            <img src={book.image} alt={book.title} className="book-image" />
            <h3>{book.title}</h3>
            <p>{book.description}</p>
            <a href={book.pdf} download className="download-button">Download</a>
          </div>
        ))}
        {filteredFantasyBooks.length === 0 && <p>No books found.</p>}
      </div>

      <hr className="section-divider" />

     
      <h2 className="category-title mt-5">Children Books</h2>
      <div className="books-grid">
        {filteredChildrenBooks.map(book => (
          <div key={book.id} className="book-card">
            <img src={book.image} alt={book.title} className="book-image" />
            <h3>{book.title}</h3>
            <p>{book.description}</p>
            <a href={book.pdf} download className="download-button">Download</a>
          </div>
        ))}
        {filteredChildrenBooks.length === 0 && <p>No books found.</p>}
      </div>
    </div>
  );
}
