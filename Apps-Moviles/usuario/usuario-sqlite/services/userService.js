import UserRepos from "@/repositories/userRepo";
import { validarId, validarUsuario } from "@/utils/validaciones";

const UserService = {
  async obtenerUsuarios() {
    return await UserRepos.findAll();
  },

  async obtenerUsuario(id) {
    return await UserRepos.findById(validarId(id));
  },

  async registrarUsuario(usuario) {
    return await UserRepos.create(validarUsuario(usuario));
  },

  async actualizarUsuario(id, usuario) {
    return await UserRepos.update(validarId(id), validarUsuario(usuario));
  },

  async eliminarUsuario(id) {
    return await UserRepos.delete(validarId(id));
  },
};

export default UserService;
