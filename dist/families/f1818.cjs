const {createElement}=require("react");
const {LinearArrowsArrowUpZA}=require("../icons/LinearArrowsArrowUpZA.cjs");
const styles={linear:LinearArrowsArrowUpZA};
function ArrowUpZA({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowUpZA=ArrowUpZA;
