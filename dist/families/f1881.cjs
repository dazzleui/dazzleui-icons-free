const {createElement}=require("react");
const {LinearArrowsRefreshCw}=require("../icons/LinearArrowsRefreshCw.cjs");
const styles={linear:LinearArrowsRefreshCw};
function RefreshCw({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.RefreshCw=RefreshCw;
