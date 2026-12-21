const {createElement}=require("react");
const {LinearFilmVideoAlbum}=require("../icons/LinearFilmVideoAlbum.cjs");
const styles={linear:LinearFilmVideoAlbum};
function Album({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Album=Album;
