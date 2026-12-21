const {createElement}=require("react");
const {LinearArrowsArrowDownZA}=require("../icons/LinearArrowsArrowDownZA.cjs");
const styles={linear:LinearArrowsArrowDownZA};
function ArrowDownZA({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowDownZA=ArrowDownZA;
