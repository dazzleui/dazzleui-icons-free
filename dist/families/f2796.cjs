const {createElement}=require("react");
const {LinearFilmVideoVideoPlus}=require("../icons/LinearFilmVideoVideoPlus.cjs");
const styles={linear:LinearFilmVideoVideoPlus};
function VideoPlus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.VideoPlus=VideoPlus;
