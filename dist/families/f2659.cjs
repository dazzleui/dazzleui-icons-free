const {createElement}=require("react");
const {LinearFilesFileBlockAlt1}=require("../icons/LinearFilesFileBlockAlt1.cjs");
const styles={linear:LinearFilesFileBlockAlt1};
function FileBlockAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FileBlockAlt1=FileBlockAlt1;
