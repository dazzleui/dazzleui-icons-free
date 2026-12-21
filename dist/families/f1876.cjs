const {createElement}=require("react");
const {LinearArrowsRefreshCwAlt1}=require("../icons/LinearArrowsRefreshCwAlt1.cjs");
const styles={linear:LinearArrowsRefreshCwAlt1};
function RefreshCwAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.RefreshCwAlt1=RefreshCwAlt1;
