const {createElement}=require("react");
const {LinearFilesFilePencil}=require("../icons/LinearFilesFilePencil.cjs");
const styles={linear:LinearFilesFilePencil};
function FilePencil({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FilePencil=FilePencil;
