const {createElement}=require("react");
const {LinearCodingWindowFlip}=require("../icons/LinearCodingWindowFlip.cjs");
const styles={linear:LinearCodingWindowFlip};
function WindowFlip({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.WindowFlip=WindowFlip;
