const {createElement}=require("react");
const {LinearFilesFileArrowDownAlt1}=require("../icons/LinearFilesFileArrowDownAlt1.cjs");
const styles={linear:LinearFilesFileArrowDownAlt1};
function FileArrowDownAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FileArrowDownAlt1=FileArrowDownAlt1;
