function Image(title, artist, date) {
    this.title = title;
    this.artist = artist;
    this.date = date;
  }
  
  Image.prototype.show = function() {
    console.log(`${this.title} (${this.artist}, ${this.date})`);
  };
  
  const imagesObject = {
    list: [],
    contains: function(title) {
      return this.list.some(img => img.title === title);
    },
    add: function(title, artist, date) {
      if (!this.contains(title)) {
        this.list.push(new Image(title, artist, date));
      }
    },
    edit: function(title, artist, date) {
      const img = this.list.find(img => img.title === title);
      if (img) {
        img.artist = artist;
        img.date = date;
      }
    },
    delete: function(title) {
      const index = this.list.findIndex(img => img.title === title);
      if (index !== -1) this.list.splice(index, 1);
    },
    show: function() {
      if (this.list.length === 0) console.log("No hay imágenes.");
      else this.list.forEach(img => img.show());
    },
    clear: function() {
      this.list = [];
    }
  };
  
  let initialImages = [
    { title: 'Mona Lisa', artist: 'Leonardo da Vinci', date: 1503 },
    { title: 'The Last Supper', artist: 'Leonardo da Vinci', date: 1495 },
    { title: 'The Starry Night', artist: 'Vincent van Gogh', date: 1889 },
    { title: 'The Scream', artist: 'Edvard Munch', date: 1893 },
    { title: 'Guernica', artist: 'Pablo Picasso', date: 1937 },
    { title: 'The Kiss', artist: 'Gustav Klimt', date: 1907 },
    { title: 'Girl With a Pearl Earring', artist: 'Johannes Vermeer', date: 1665 },
    { title: 'The Birth of Venus', artist: 'Sandro Botticelli', date: 1485 },
    { title: 'Las Meninas', artist: 'Diego Velázquez', date: 1656 },
    { title: 'Creation of Adam', artist: 'Michelangelo', date: 1512 }
  ];
  
  initialImages.forEach(img => imagesObject.add(img.title, img.artist, img.date));
  
  imagesObject.show();
  imagesObject.edit('Mona Lisa', 'Da Vinci', 1504);
  imagesObject.delete('The Scream');
  imagesObject.show();
  imagesObject.clear();
  imagesObject.show();