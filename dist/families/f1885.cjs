const {createElement}=require("react");
const {LinearArrowsRotateCcw}=require("../icons/LinearArrowsRotateCcw.cjs");
const styles={linear:LinearArrowsRotateCcw};
function RotateCcw({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.RotateCcw=RotateCcw;
