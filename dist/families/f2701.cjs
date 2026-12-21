const {createElement}=require("react");
const {LinearFilesFileSearchAlt1}=require("../icons/LinearFilesFileSearchAlt1.cjs");
const styles={linear:LinearFilesFileSearchAlt1};
function FileSearchAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FileSearchAlt1=FileSearchAlt1;
