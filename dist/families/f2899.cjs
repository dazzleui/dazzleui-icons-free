const {createElement}=require("react");
const {LinearImagesImage}=require("../icons/LinearImagesImage.cjs");
const styles={linear:LinearImagesImage};
function Image({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Image=Image;
