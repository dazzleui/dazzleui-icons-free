const {createElement}=require("react");
const {LinearFilesFileMinusAlt1}=require("../icons/LinearFilesFileMinusAlt1.cjs");
const styles={linear:LinearFilesFileMinusAlt1};
function FileMinusAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FileMinusAlt1=FileMinusAlt1;
