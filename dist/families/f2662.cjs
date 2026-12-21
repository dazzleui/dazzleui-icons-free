const {createElement}=require("react");
const {LinearFilesFileBookmarkAlt1}=require("../icons/LinearFilesFileBookmarkAlt1.cjs");
const styles={linear:LinearFilesFileBookmarkAlt1};
function FileBookmarkAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FileBookmarkAlt1=FileBookmarkAlt1;
