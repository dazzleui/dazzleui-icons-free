const {createElement}=require("react");
const {LinearFilmVideoVideoSlash}=require("../icons/LinearFilmVideoVideoSlash.cjs");
const styles={linear:LinearFilmVideoVideoSlash};
function VideoSlash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.VideoSlash=VideoSlash;
