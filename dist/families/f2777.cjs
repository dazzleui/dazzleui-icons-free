const {createElement}=require("react");
const {LinearFilmVideoMusicNote}=require("../icons/LinearFilmVideoMusicNote.cjs");
const styles={linear:LinearFilmVideoMusicNote};
function MusicNote({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MusicNote=MusicNote;
