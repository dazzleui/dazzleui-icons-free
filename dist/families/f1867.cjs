const {createElement}=require("react");
const {LinearArrowsMinimize}=require("../icons/LinearArrowsMinimize.cjs");
const styles={linear:LinearArrowsMinimize};
function Minimize({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Minimize=Minimize;
