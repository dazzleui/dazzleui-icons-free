const {createElement}=require("react");
const {LinearArrowsUpload}=require("../icons/LinearArrowsUpload.cjs");
const styles={linear:LinearArrowsUpload};
function Upload({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Upload=Upload;
