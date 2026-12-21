const {createElement}=require("react");
const {LinearEditingGalleryThumbnails}=require("../icons/LinearEditingGalleryThumbnails.cjs");
const styles={linear:LinearEditingGalleryThumbnails};
function GalleryThumbnails({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.GalleryThumbnails=GalleryThumbnails;
