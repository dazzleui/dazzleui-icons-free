const {createElement}=require("react");
const {LinearArrowsLoop}=require("../icons/LinearArrowsLoop.cjs");
const styles={linear:LinearArrowsLoop};
function Loop({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Loop=Loop;
