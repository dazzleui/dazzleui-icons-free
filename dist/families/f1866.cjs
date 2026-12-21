const {createElement}=require("react");
const {LinearArrowsMaximize}=require("../icons/LinearArrowsMaximize.cjs");
const styles={linear:LinearArrowsMaximize};
function Maximize({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Maximize=Maximize;
