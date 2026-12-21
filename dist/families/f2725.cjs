const {createElement}=require("react");
const {LinearFilesFolderHeart}=require("../icons/LinearFilesFolderHeart.cjs");
const styles={linear:LinearFilesFolderHeart};
function FolderHeart({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FolderHeart=FolderHeart;
