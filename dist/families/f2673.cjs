const {createElement}=require("react");
const {LinearFilesFileDollar}=require("../icons/LinearFilesFileDollar.cjs");
const styles={linear:LinearFilesFileDollar};
function FileDollar({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FileDollar=FileDollar;
