const {createElement}=require("react");
const {LinearFilmVideoListMusic}=require("../icons/LinearFilmVideoListMusic.cjs");
const styles={linear:LinearFilmVideoListMusic};
function ListMusic({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ListMusic=ListMusic;
