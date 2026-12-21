const {createElement}=require("react");
const {LinearImagesImageMinus}=require("../icons/LinearImagesImageMinus.cjs");
const styles={linear:LinearImagesImageMinus};
function ImageMinus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ImageMinus=ImageMinus;
