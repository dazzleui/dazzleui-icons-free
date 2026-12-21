const {createElement}=require("react");
const {LinearImagesImageSquareXmark}=require("../icons/LinearImagesImageSquareXmark.cjs");
const styles={linear:LinearImagesImageSquareXmark};
function ImageSquareXmark({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ImageSquareXmark=ImageSquareXmark;
