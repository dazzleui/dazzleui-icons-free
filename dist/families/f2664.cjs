const {createElement}=require("react");
const {LinearFilesFileBookmark}=require("../icons/LinearFilesFileBookmark.cjs");
const styles={linear:LinearFilesFileBookmark};
function FileBookmark({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FileBookmark=FileBookmark;
