/** Builds Express handlers for any service made by createResourceService. */
export function createResourceController(service) {
  return {
    list: async (req, res) => res.json(await service.list(req.user.id, req.query.petId)),
    get: async (req, res) => res.json(await service.get(req.user.id, req.params.id)),
    create: async (req, res) => res.status(201).json(await service.create(req.user.id, req.body)),
    update: async (req, res) =>
      res.json(await service.update(req.user.id, req.params.id, req.body)),
    remove: async (req, res) => {
      await service.remove(req.user.id, req.params.id);
      res.status(204).end();
    },
  };
}
