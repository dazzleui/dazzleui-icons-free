const {createElement}=require("react");
const {LinearFilmVideoClarinet}=require("../icons/LinearFilmVideoClarinet.cjs");
const styles={linear:LinearFilmVideoClarinet};
function Clarinet({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Clarinet=Clarinet;
