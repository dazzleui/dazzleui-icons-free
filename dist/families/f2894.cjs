const {createElement}=require("react");
const {LinearImagesImagePortrait}=require("../icons/LinearImagesImagePortrait.cjs");
const styles={linear:LinearImagesImagePortrait};
function ImagePortrait({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ImagePortrait=ImagePortrait;
