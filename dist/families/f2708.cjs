const {createElement}=require("react");
const {LinearFilesFileXmarkAlt1}=require("../icons/LinearFilesFileXmarkAlt1.cjs");
const styles={linear:LinearFilesFileXmarkAlt1};
function FileXmarkAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FileXmarkAlt1=FileXmarkAlt1;
