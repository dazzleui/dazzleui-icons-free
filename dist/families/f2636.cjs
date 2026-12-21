const {createElement}=require("react");
const {LinearFilesBoxArchive}=require("../icons/LinearFilesBoxArchive.cjs");
const styles={linear:LinearFilesBoxArchive};
function BoxArchive({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.BoxArchive=BoxArchive;
