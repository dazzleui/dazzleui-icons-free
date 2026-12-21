const {createElement}=require("react");
const {LinearEcommerceBookmark}=require("../icons/LinearEcommerceBookmark.cjs");
const styles={linear:LinearEcommerceBookmark};
function Bookmark({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Bookmark=Bookmark;
