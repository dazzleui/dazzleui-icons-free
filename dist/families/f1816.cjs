const {createElement}=require("react");
const {LinearArrowsArrowUpSmallBig}=require("../icons/LinearArrowsArrowUpSmallBig.cjs");
const styles={linear:LinearArrowsArrowUpSmallBig};
function ArrowUpSmallBig({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowUpSmallBig=ArrowUpSmallBig;
