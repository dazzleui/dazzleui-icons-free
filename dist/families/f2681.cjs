const {createElement}=require("react");
const {LinearFilesFileHorizontal}=require("../icons/LinearFilesFileHorizontal.cjs");
const styles={linear:LinearFilesFileHorizontal};
function FileHorizontal({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FileHorizontal=FileHorizontal;
