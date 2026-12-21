const {createElement}=require("react");
const {LinearFilesFileArrowUpAlt1}=require("../icons/LinearFilesFileArrowUpAlt1.cjs");
const styles={linear:LinearFilesFileArrowUpAlt1};
function FileArrowUpAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FileArrowUpAlt1=FileArrowUpAlt1;
