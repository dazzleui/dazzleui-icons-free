const {createElement}=require("react");
const {LinearFilmVideoVideo}=require("../icons/LinearFilmVideoVideo.cjs");
const styles={linear:LinearFilmVideoVideo};
function Video({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Video=Video;
