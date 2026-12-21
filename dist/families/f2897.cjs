const {createElement}=require("react");
const {LinearImagesImageSquare}=require("../icons/LinearImagesImageSquare.cjs");
const styles={linear:LinearImagesImageSquare};
function ImageSquare({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ImageSquare=ImageSquare;
