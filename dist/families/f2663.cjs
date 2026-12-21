const {createElement}=require("react");
const {LinearFilesFileBookmarkAlt}=require("../icons/LinearFilesFileBookmarkAlt.cjs");
const styles={linear:LinearFilesFileBookmarkAlt};
function FileBookmarkAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FileBookmarkAlt=FileBookmarkAlt;
