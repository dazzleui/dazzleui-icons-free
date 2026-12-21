const {createElement}=require("react");
const {LinearFilmVideoMusicNoteSlash}=require("../icons/LinearFilmVideoMusicNoteSlash.cjs");
const styles={linear:LinearFilmVideoMusicNoteSlash};
function MusicNoteSlash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MusicNoteSlash=MusicNoteSlash;
