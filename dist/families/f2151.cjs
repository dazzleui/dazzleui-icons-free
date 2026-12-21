const {createElement}=require("react");
const {LinearCodingWindow}=require("../icons/LinearCodingWindow.cjs");
const styles={linear:LinearCodingWindow};
function Window({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Window=Window;
