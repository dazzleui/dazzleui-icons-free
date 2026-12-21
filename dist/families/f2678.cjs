const {createElement}=require("react");
const {LinearFilesFileHeartAlt1}=require("../icons/LinearFilesFileHeartAlt1.cjs");
const styles={linear:LinearFilesFileHeartAlt1};
function FileHeartAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FileHeartAlt1=FileHeartAlt1;
